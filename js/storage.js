/**
 * ALIMEN-TEC | Gestión de estado local (localStorage) y motor de sugerencias
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'alimentec_state_v2';
  var listeners = [];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function safeReadStorage() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.ingredients) || !Array.isArray(parsed.recipes)) {
        return null;
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function safeWriteStorage(payload) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ingredients: payload.ingredients,
        recipes: payload.recipes,
        selectedRecipeId: payload.selectedRecipeId
      }));
    } catch (e) {
      // Fallback silencioso si localStorage no está disponible
    }
  }

  function createInitialState() {
    var saved = safeReadStorage();
    var data = global.ALIMENTEC_DATA;
    if (saved) {
      return {
        ingredients: saved.ingredients,
        recipes: saved.recipes,
        selectedRecipeId: saved.selectedRecipeId || (saved.recipes[0] ? saved.recipes[0].id : null),
        activeTab: 'inicio',
        pantrySearch: '',
        pantryFilter: 'all',
        ingSearch: '',
        ingCategory: 'all',
        recSearch: '',
        recCategory: 'all'
      };
    }

    var defaultIngredients = clone(data.DEFAULT_INGREDIENTS);
    var defaultRecipes = clone(data.DEFAULT_RECIPES);
    return {
      ingredients: defaultIngredients,
      recipes: defaultRecipes,
      selectedRecipeId: null,
      activeTab: 'inicio',
      pantrySearch: '',
      pantryFilter: 'all',
      ingSearch: '',
      ingCategory: 'all',
      recSearch: '',
      recCategory: 'all'
    };
  }

  var state = createInitialState();

  function notify(persist) {
    if (persist) {
      safeWriteStorage(state);
    }
    listeners.forEach(function (fn) {
      fn(state);
    });
  }

  function subscribe(fn) {
    listeners.push(fn);
    return function unsubscribe() {
      listeners = listeners.filter(function (item) {
        return item !== fn;
      });
    };
  }

  function getState() {
    return state;
  }

  function setTab(tabName) {
    var valid = ['inicio', 'ingredientes', 'recetas', 'mas'];
    if (valid.indexOf(tabName) === -1 || state.activeTab === tabName) return;
    state.activeTab = tabName;
    notify(false);
  }

  function setSelectedRecipe(recipeId) {
    state.selectedRecipeId = recipeId;
    notify(true);
  }

  function setFilter(key, value) {
    if (Object.prototype.hasOwnProperty.call(state, key)) {
      state[key] = value;
      notify(false);
    }
  }

  function toggleIngredientAvailable(ingredientId) {
    state.ingredients = state.ingredients.map(function (ing) {
      if (ing.id !== ingredientId) return ing;
      var nextAvailable = !ing.available;
      return Object.assign({}, ing, {
        available: nextAvailable,
        priority: nextAvailable ? ing.priority : false
      });
    });
    notify(true);
  }

  function toggleIngredientPriority(ingredientId) {
    state.ingredients = state.ingredients.map(function (ing) {
      if (ing.id !== ingredientId) return ing;
      var nextPriority = !ing.priority;
      return Object.assign({}, ing, {
        priority: nextPriority,
        // Al priorizar un ingrediente se marca disponible en despensa para activar sugerencias
        available: nextPriority ? true : ing.available
      });
    });
    notify(true);
  }

  function updateIngredientQuantity(ingredientId, quantity) {
    var value = String(quantity == null ? '' : quantity).trim();
    state.ingredients = state.ingredients.map(function (ing) {
      return ing.id === ingredientId ? Object.assign({}, ing, { quantity: value }) : ing;
    });
    notify(true);
  }

  function addIngredient(input) {
    var newIng = {
      id: 'ing-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      name: input.name.trim(),
      category: input.category,
      unit: input.unit.trim() || 'Unidad',
      quantity: String(input.quantity == null ? '' : input.quantity).trim(),
      nutrition: input.nutrition.trim(),
      safety: input.safety.trim() || 'Lavar antes de preparar y conservar según tipo de alimento.',
      available: Boolean(input.available),
      priority: Boolean(input.priority),
      custom: true
    };
    if (newIng.priority) {
      newIng.available = true;
    }
    state.ingredients = [newIng].concat(state.ingredients);
    notify(true);
    return newIng;
  }

  function deleteIngredient(ingredientId) {
    state.ingredients = state.ingredients.filter(function (ing) {
      return ing.id !== ingredientId;
    });
    state.recipes = state.recipes.map(function (rec) {
      return Object.assign({}, rec, {
        ingredientIds: rec.ingredientIds.filter(function (id) {
          return id !== ingredientId;
        })
      });
    });
    notify(true);
  }

  function addRecipe(input) {
    var safetyList = Array.isArray(input.safety)
      ? input.safety
      : String(input.safety || '')
          .split(/\r?\n/)
          .map(function (line) { return line.replace(/^[-*•]\s*/, '').trim(); })
          .filter(Boolean);

    var newRec = {
      id: 'rec-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      name: input.name.trim(),
      category: input.category,
      time: Number(input.time) || 20,
      servings: Number(input.servings) || 2,
      macros: {
        calories: Number(input.calories) || 280,
        protein: Number(input.protein) || 0,
        carbs: Number(input.carbs) || 0,
        fat: Number(input.fat) || 0
      },
      ingredientIds: input.ingredientIds.slice(),
      optionalIngredients: Array.isArray(input.optionalIngredients) ? input.optionalIngredients : [],
      steps: input.steps.slice(),
      nutrition: input.nutrition.trim(),
      safety: safetyList.length > 0 ? safetyList : ['Lavar manos, utensilios e ingredientes y cocinar completamente.'],
      allergens: String(input.allergens || '').trim() || 'Ninguno relevante.',
      custom: true
    };
    state.recipes = [newRec].concat(state.recipes);
    state.selectedRecipeId = newRec.id;
    notify(true);
    return newRec;
  }

  function deleteRecipe(recipeId) {
    state.recipes = state.recipes.filter(function (rec) {
      return rec.id !== recipeId;
    });
    if (state.selectedRecipeId === recipeId) {
      state.selectedRecipeId = null;
    }
    notify(true);
  }

  function resetToDefaults() {
    var data = global.ALIMENTEC_DATA;
    state.ingredients = clone(data.DEFAULT_INGREDIENTS);
    state.recipes = clone(data.DEFAULT_RECIPES);
    state.selectedRecipeId = null;
    notify(true);
  }

  /**
   * Calcula coincidencia y prioridad de cada receta respecto a la despensa actual.
   */
  function getRankedRecipes() {
    var ingMap = {};
    state.ingredients.forEach(function (ing) {
      ingMap[ing.id] = ing;
    });

    var ranked = state.recipes.map(function (recipe) {
      var total = recipe.ingredientIds.length;
      var matched = [];
      var missing = [];
      var priorityUsed = [];

      recipe.ingredientIds.forEach(function (id) {
        var ing = ingMap[id];
        if (!ing) return;
        if (ing.available) {
          matched.push(ing);
          if (ing.priority) {
            priorityUsed.push(ing);
          }
        } else {
          missing.push(ing);
        }
      });

      var validTotal = matched.length + missing.length;
      var matchPercent = validTotal > 0 ? Math.round((matched.length / validTotal) * 100) : 0;
      // Score: prioridad tiene alto peso para impulsar uso pronto + porcentaje de coincidencia
      var score = (priorityUsed.length * 45) + matchPercent + (matched.length * 4);

      return {
        recipe: recipe,
        totalIngredients: validTotal || total,
        matched: matched,
        missing: missing,
        priorityUsed: priorityUsed,
        matchPercent: matchPercent,
        score: score
      };
    });

    ranked.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      if (b.matchPercent !== a.matchPercent) return b.matchPercent - a.matchPercent;
      return a.recipe.time - b.recipe.time;
    });

    return ranked;
  }

  global.ALIMENTEC_STORE = {
    subscribe: subscribe,
    getState: getState,
    setTab: setTab,
    setSelectedRecipe: setSelectedRecipe,
    setFilter: setFilter,
    toggleIngredientAvailable: toggleIngredientAvailable,
    toggleIngredientPriority: toggleIngredientPriority,
    updateIngredientQuantity: updateIngredientQuantity,
    addIngredient: addIngredient,
    deleteIngredient: deleteIngredient,
    addRecipe: addRecipe,
    deleteRecipe: deleteRecipe,
    resetToDefaults: resetToDefaults,
    getRankedRecipes: getRankedRecipes
  };
})(window);

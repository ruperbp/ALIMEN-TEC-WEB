/**
 * ALIMEN-TEC | Controlador de interfaz, eventos y renderizado en tiempo real
 */
(function (global) {
  'use strict';

  var Store = global.ALIMENTEC_STORE;
  var Data = global.ALIMENTEC_DATA;

  function escapeHtml(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  // Referencias del DOM
  var dom = {
    desktopTabs: document.querySelectorAll('.desktop-nav .nav-btn'),
    mobileTabs: document.querySelectorAll('.mobile-bottom-nav .mobile-nav-btn'),
    panels: document.querySelectorAll('.tab-panel'),
    brandLink: document.querySelector('.brand-logo'),

    // Inicio
    statDisponibles: document.getElementById('inicio-stat-disponibles'),
    statPrioritarios: document.getElementById('inicio-stat-prioritarios'),
    statRecetas: document.getElementById('inicio-stat-recetas'),
    pantrySearch: document.getElementById('pantry-search'),
    pantryFilterBtns: document.querySelectorAll('[data-pantry-filter]'),
    quickPantryList: document.getElementById('quick-pantry-list'),
    suggestionsList: document.getElementById('suggestions-list'),
    techSheetContent: document.getElementById('tech-sheet-content'),

    // Ingredientes
    formAddIngredient: document.getElementById('form-add-ingredient'),
    ingFormFeedback: document.getElementById('ing-form-feedback'),
    ingTotalCount: document.getElementById('ingredients-total-count'),
    ingInventorySearch: document.getElementById('ing-inventory-search'),
    ingCategoryFilter: document.getElementById('ing-category-filter'),
    ingredientsInventoryList: document.getElementById('ingredients-inventory-list'),

    // Recetas
    formAddRecipe: document.getElementById('form-add-recipe'),
    recIngredientSelector: document.getElementById('rec-ingredient-selector'),
    recFormFeedback: document.getElementById('rec-form-feedback'),
    recTotalCount: document.getElementById('recipes-total-count'),
    recInventorySearch: document.getElementById('rec-inventory-search'),
    recCategoryFilter: document.getElementById('rec-category-filter'),
    recipesInventoryList: document.getElementById('recipes-inventory-list'),

    // Más
    resetFeedback: null
  };

  function renderTabs(state) {
    var active = state.activeTab;

    dom.desktopTabs.forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-tab') === active;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    dom.mobileTabs.forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-tab') === active;
      btn.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    dom.panels.forEach(function (panel) {
      var isCurrent = panel.id === 'panel-' + active;
      panel.classList.toggle('is-active', isCurrent);
      panel.hidden = !isCurrent;
    });

    // Rotar mensaje educativo en el encabezado según pestaña
  }

  function renderQuickPantry(state) {
    var availableCount = state.ingredients.filter(function (i) { return i.available; }).length;
    var priorityCount = state.ingredients.filter(function (i) { return i.priority; }).length;

    dom.statDisponibles.textContent = availableCount;
    dom.statPrioritarios.textContent = priorityCount;

    dom.pantryFilterBtns.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-pantry-filter') === state.pantryFilter);
    });

    var query = normalizeText(state.pantrySearch);
    var filtered = state.ingredients.filter(function (ing) {
      if (state.pantryFilter === 'available' && !ing.available) return false;
      if (state.pantryFilter === 'priority' && !ing.priority) return false;
      if (query && normalizeText(ing.name + ' ' + ing.category).indexOf(query) === -1) return false;
      return true;
    });

    // Ordenar: prioritarios primero, luego disponibles, luego alfabético
    filtered.sort(function (a, b) {
      if (a.priority !== b.priority) return a.priority ? -1 : 1;
      if (a.available !== b.available) return a.available ? -1 : 1;
      return a.name.localeCompare(b.name, 'es');
    });

    if (filtered.length === 0) {
      dom.quickPantryList.innerHTML = '<li class="empty-state">No hay ingredientes que coincidan con este filtro.</li>';
      return;
    }

    var html = filtered.map(function (ing) {
      var itemClasses = ['pantry-item'];
      if (ing.available) itemClasses.push('is-available');
      if (ing.priority) itemClasses.push('is-priority');

      return (
        '<li class="' + itemClasses.join(' ') + '">' +
          '<button type="button" class="pantry-toggle-btn" data-action="toggle-available" data-id="' + escapeHtml(ing.id) + '" aria-pressed="' + (ing.available ? 'true' : 'false') + '">' +
            '<span class="pantry-check" aria-hidden="true">' +
              (ing.available
                ? '<svg viewBox="0 0 16 16" width="13" height="13"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
                : '') +
            '</span>' +
            '<span class="pantry-item-info">' +
              '<span class="pantry-item-name">' + escapeHtml(ing.name) + '</span>' +
              '<span class="pantry-item-cat">' + escapeHtml(ing.quantity || '—') + ' ' + escapeHtml(ing.unit || '') + '</span>' +
            '</span>' +
          '</button>' +
          '<input class="pantry-quantity" type="number" min="0" step="any" value="' + escapeHtml(ing.quantity || '') + '" data-action="update-quantity" data-id="' + escapeHtml(ing.id) + '" aria-label="Cantidad de ' + escapeHtml(ing.name) + '" placeholder="Cant.">' +
          '<button type="button" class="priority-btn ' + (ing.priority ? 'is-active' : '') + '" data-action="toggle-priority" data-id="' + escapeHtml(ing.id) + '" aria-label="Priorizar ' + escapeHtml(ing.name) + '" aria-pressed="' + (ing.priority ? 'true' : 'false') + '" title="Priorizar ingrediente">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" fill="' + (ing.priority ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>' +
          '</button>' +
        '</li>'
      );
    }).join('');

    dom.quickPantryList.innerHTML = html;
  }

  function renderSuggestionsAndSheet(state) {
    var ranked = Store.getRankedRecipes();
    var viableCount = ranked.filter(function (item) {
      return item.matched.length > 0;
    }).length;
    dom.statRecetas.textContent = viableCount;

    if (ranked.length === 0) {
      dom.suggestionsList.innerHTML = '<div class="empty-state">No hay recetas registradas todavía.</div>';
      dom.techSheetContent.innerHTML = '<div class="empty-state">Selecciona o agrega una receta para visualizar su ficha técnica educativa.</div>';
      return;
    }

    // Asegurar que exista una receta seleccionada válida
    var selectedItem = ranked.find(function (item) {
      return item.recipe.id === state.selectedRecipeId;
    });
    if (!selectedItem) {
      selectedItem = ranked[0];
    }

    var suggestionsHtml = ranked.map(function (item) {
      var rec = item.recipe;
      var isSelected = rec.id === selectedItem.recipe.id;
      var badgeClass = item.matchPercent >= 75 ? 'is-high' : (item.matchPercent >= 40 ? 'is-medium' : '');

      var priorityBadge = item.priorityUsed.length > 0
        ? '<span class="suggestion-priority-tag">Usa ' + item.priorityUsed.length + ' prioritario' + (item.priorityUsed.length > 1 ? 's' : '') + '</span>'
        : '';

      return (
        '<button type="button" class="suggestion-item ' + (isSelected ? 'is-selected' : '') + '" role="option" aria-selected="' + (isSelected ? 'true' : 'false') + '" data-action="select-recipe" data-id="' + escapeHtml(rec.id) + '">' +
          '<div class="suggestion-top">' +
            '<h3 class="suggestion-title">' + escapeHtml(rec.name) + '</h3>' +
            '<span class="match-badge ' + badgeClass + '">' + item.matchPercent + '% despensa</span>' +
          '</div>' +
          '<div class="suggestion-meta">' +
            '<span>' + escapeHtml(rec.category) + '</span>' +
            '<span>&middot; ' + escapeHtml(rec.time) + ' min</span>' +
            '<span>&middot; ' + item.matched.length + '/' + item.totalIngredients + ' ingredientes</span>' +
          '</div>' +
          priorityBadge +
          '<div class="match-bar" aria-hidden="true">' +
            '<div class="match-bar-fill" style="width:' + item.matchPercent + '%"></div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    dom.suggestionsList.innerHTML = suggestionsHtml;
    renderTechSheet(selectedItem, state.ingredients);
  }

  function getRecipeMacros(rec) {
    if (rec && rec.macros) {
      return {
        calories: rec.macros.calories || 0,
        protein: rec.macros.protein || 0,
        carbs: rec.macros.carbs || 0,
        fat: rec.macros.fat || 0
      };
    }
    return {
      calories: (rec && rec.calories) || 0,
      protein: 0,
      carbs: 0,
      fat: 0
    };
  }

  function renderTechSheet(rankedItem, allIngredients) {
    var rec = rankedItem.recipe;
    var macros = getRecipeMacros(rec);
    var ingMap = {};
    allIngredients.forEach(function (ing) {
      ingMap[ing.id] = ing;
    });

    var ingredientPills = rec.ingredientIds.map(function (id) {
      var ing = ingMap[id];
      if (!ing) return '';
      var cls = 'ing-pill';
      var prefix = 'Falta: ';
      if (ing.priority) {
        cls += ' is-prio';
        prefix = 'Prioritario: ';
      } else if (ing.available) {
        cls += ' is-have';
        prefix = 'Disponible: ';
      }
      return '<span class="' + cls + '" title="' + escapeHtml(prefix + ing.name) + '">' + escapeHtml(ing.name) + '</span>';
    }).join('');

    var optionalPills = Array.isArray(rec.optionalIngredients) && rec.optionalIngredients.length > 0
      ? rec.optionalIngredients.map(function (opt) {
          return '<span class="ing-pill is-optional" title="Ingrediente opcional">' + escapeHtml(opt) + '</span>';
        }).join('')
      : '';

    var stepsHtml = rec.steps.map(function (step) {
      return '<li>' + escapeHtml(step) + '</li>';
    }).join('');

    var safetyItems = Array.isArray(rec.safety) ? rec.safety : [rec.safety];
    var safetyHtml = safetyItems.filter(Boolean).map(function (tip) {
      return '<li>' + escapeHtml(tip) + '</li>';
    }).join('');

    var allergensText = rec.allergens || 'Ninguno relevante.';
    var hasAllergens = normalizeText(allergensText).indexOf('ninguno') === -1;

    dom.techSheetContent.innerHTML = (
      '<div class="sheet-hero">' +
        '<div class="sheet-badges">' +
          '<span class="sheet-tag">' + escapeHtml(rec.category) + '</span>' +
          '<span class="sheet-tag">' + escapeHtml(rec.time) + ' min</span>' +
          '<span class="sheet-tag">' + escapeHtml(rec.servings) + ' ' + (Number(rec.servings) === 1 ? 'porción' : 'porciones') + '</span>' +
          '<span class="sheet-tag">~' + escapeHtml(macros.calories) + ' kcal/porción</span>' +
        '</div>' +
        '<h3 class="sheet-recipe-name">' + escapeHtml(rec.name) + '</h3>' +
        '<p class="card-caption">Disponibilidad actual: <strong>' + rankedItem.matched.length + ' de ' + rankedItem.totalIngredients + '</strong> ingredientes base (' + rankedItem.matchPercent + '%).</p>' +
        '<div class="sheet-ingredients-wrap">' + ingredientPills + optionalPills + '</div>' +
      '</div>' +

      '<section class="sheet-block sheet-block--prep" aria-label="Preparación">' +
        '<div class="sheet-block-head">' +
          '<span class="sheet-block-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
          '</span>' +
          '<h4 class="sheet-block-title">Preparación paso a paso</h4>' +
        '</div>' +
        '<ol class="sheet-steps">' + stepsHtml + '</ol>' +
      '</section>' +

      '<section class="sheet-block sheet-block--nutrition" aria-label="Aporte nutricional">' +
        '<div class="sheet-block-head">' +
          '<span class="sheet-block-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24"><path d="M12 20c4.5-2.5 7-6.5 7-11a7 7 0 0 0-14 0c0 4.5 2.5 8.5 7 11Z" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>' +
          '</span>' +
          '<h4 class="sheet-block-title">Datos nutricionales por porción aprox.</h4>' +
        '</div>' +
        '<div class="macro-grid">' +
          '<div class="macro-item"><span class="macro-label">Energía</span><strong>' + escapeHtml(macros.calories) + ' kcal</strong></div>' +
          '<div class="macro-item"><span class="macro-label">Proteínas</span><strong>' + escapeHtml(macros.protein) + ' g</strong></div>' +
          '<div class="macro-item"><span class="macro-label">Carbohidratos</span><strong>' + escapeHtml(macros.carbs) + ' g</strong></div>' +
          '<div class="macro-item"><span class="macro-label">Grasas</span><strong>' + escapeHtml(macros.fat) + ' g</strong></div>' +
        '</div>' +
        '<p class="sheet-block-text" style="margin-top:0.6rem;">' + escapeHtml(rec.nutrition) + '</p>' +
      '</section>' +

      '<section class="sheet-block sheet-block--safety" aria-label="Recomendaciones de inocuidad">' +
        '<div class="sheet-block-head">' +
          '<span class="sheet-block-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24"><path d="M12 3 4 7v5c0 5 3.4 8.8 8 10 4.6-1.2 8-5 8-10V7l-8-4Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 9v4m0 3h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
          '</span>' +
          '<h4 class="sheet-block-title">Recomendaciones de inocuidad</h4>' +
        '</div>' +
        '<ul class="sheet-safety-list">' + safetyHtml + '</ul>' +
      '</section>' +

      '<section class="sheet-block sheet-block--allergens ' + (hasAllergens ? 'has-allergens' : '') + '" aria-label="Alérgenos">' +
        '<div class="sheet-block-head" style="margin-bottom:0.25rem;">' +
          '<span class="sheet-block-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 8v5m0 3h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
          '</span>' +
          '<h4 class="sheet-block-title">Alérgenos</h4>' +
        '</div>' +
        '<p class="sheet-block-text"><strong>' + escapeHtml(allergensText) + '</strong></p>' +
      '</section>'
    );
  }

  function renderIngredientsInventory(state) {
    dom.ingTotalCount.textContent = state.ingredients.length;

    var query = normalizeText(state.ingSearch);
    var cat = state.ingCategory;

    var filtered = state.ingredients.filter(function (ing) {
      if (cat !== 'all' && ing.category !== cat) return false;
      if (query && normalizeText(ing.name + ' ' + ing.nutrition).indexOf(query) === -1) return false;
      return true;
    });

    if (filtered.length === 0) {
      dom.ingredientsInventoryList.innerHTML = '<div class="empty-state">No se encontraron ingredientes con ese criterio.</div>';
      return;
    }

    dom.ingredientsInventoryList.innerHTML = filtered.map(function (ing) {
      return (
        '<details class="inventory-item-card ' + (ing.available ? 'is-available' : '') + '">' +
          '<summary class="inventory-item-summary"><span class="inv-item-name">' + escapeHtml(ing.name) + '</span><span class="details-hint">Ver detalles</span></summary>' +
          '<div class="inventory-item-details">' +
            '<div class="inv-card-top">' +
              '<div>' +
                '<h3 class="inv-item-name">' + escapeHtml(ing.name) + '</h3>' +
                '<span class="inv-category-tag">' + escapeHtml(ing.category) + ' &middot; ' + escapeHtml(ing.quantity || 'Sin cantidad') + ' ' + escapeHtml(ing.unit) + '</span>' +
              '</div>' +
            '</div>' +
            '<p class="inv-detail-line"><strong>Nutrición:</strong> ' + escapeHtml(ing.nutrition) + '</p>' +
            '<p class="inv-safety-line"><strong>Inocuidad:</strong> ' + escapeHtml(ing.safety) + '</p>' +
          '</div>' +
          '<div class="inv-card-actions">' +
            '<div style="display:flex;gap:0.35rem;flex-wrap:wrap;">' +
              '<button type="button" class="mini-toggle ' + (ing.available ? 'is-active' : '') + '" data-action="toggle-available" data-id="' + escapeHtml(ing.id) + '">' + (ing.available ? 'En casa' : 'Sin stock') + '</button>' +
              '<button type="button" class="mini-toggle ' + (ing.priority ? 'is-priority-active' : '') + '" data-action="toggle-priority" data-id="' + escapeHtml(ing.id) + '">' + (ing.priority ? 'Prioritario' : 'Priorizar') + '</button>' +
            '</div>' +
            '<button type="button" class="btn-delete-item" data-action="delete-ingredient" data-id="' + escapeHtml(ing.id) + '" aria-label="Eliminar ' + escapeHtml(ing.name) + '">Eliminar</button>' +
          '</div>' +
        '</details>'
      );
    }).join('');
  }

  function renderRecipeIngredientSelector(state) {
    // Preservar los checkboxes marcados actualmente mientras se escribe
    var checkedIds = {};
    dom.recIngredientSelector.querySelectorAll('input[type="checkbox"]:checked').forEach(function (cb) {
      checkedIds[cb.value] = true;
    });

    var sorted = state.ingredients.slice().sort(function (a, b) {
      return a.name.localeCompare(b.name, 'es');
    });

    dom.recIngredientSelector.innerHTML = sorted.map(function (ing) {
      var isChecked = checkedIds[ing.id] ? 'checked' : '';
      return (
        '<label class="chip-option">' +
          '<input type="checkbox" name="ingredientIds" value="' + escapeHtml(ing.id) + '" ' + isChecked + '>' +
          '<span>' + escapeHtml(ing.name) + '</span>' +
        '</label>'
      );
    }).join('');
  }

  function renderRecipesInventory(state) {
    dom.recTotalCount.textContent = state.recipes.length;

    var ingMap = {};
    state.ingredients.forEach(function (ing) {
      ingMap[ing.id] = ing;
    });

    var query = normalizeText(state.recSearch);
    var cat = state.recCategory;

    var filtered = state.recipes.filter(function (rec) {
      if (cat !== 'all' && rec.category !== cat) return false;
      if (query && normalizeText(rec.name + ' ' + rec.nutrition).indexOf(query) === -1) return false;
      return true;
    });

    if (filtered.length === 0) {
      dom.recipesInventoryList.innerHTML = '<div class="empty-state">No hay recetas que coincidan con tu búsqueda.</div>';
      return;
    }

    dom.recipesInventoryList.innerHTML = filtered.map(function (rec) {
      var macros = getRecipeMacros(rec);
      var ingChips = rec.ingredientIds.map(function (id) {
        var ing = ingMap[id];
        if (!ing) return '';
        return '<span class="ing-pill ' + (ing.available ? 'is-have' : '') + '">' + escapeHtml(ing.name) + '</span>';
      }).join('');

      return (
        '<details class="recipe-inv-card">' +
          '<summary class="inventory-item-summary"><span class="inv-item-name">' + escapeHtml(rec.name) + '</span><span class="details-hint">Ver detalles</span></summary>' +
          '<div class="inventory-item-details">' +
            '<div class="inv-card-top">' +
              '<div>' +
                '<h3 class="inv-item-name">' + escapeHtml(rec.name) + '</h3>' +
                '<div class="recipe-inv-meta">' +
                  '<span class="inv-category-tag">' + escapeHtml(rec.category) + '</span>' +
                  '<span>' + escapeHtml(rec.time) + ' min</span>' +
                  '<span>&middot; ' + escapeHtml(rec.servings) + ' porc.</span>' +
                  '<span>&middot; ~' + escapeHtml(macros.calories) + ' kcal</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<p class="recipe-inv-macros">P: ' + escapeHtml(macros.protein) + ' g &middot; C: ' + escapeHtml(macros.carbs) + ' g &middot; G: ' + escapeHtml(macros.fat) + ' g &middot; <strong>Alérgenos:</strong> ' + escapeHtml(rec.allergens || 'Ninguno relevante.') + '</p>' +
            '<p class="recipe-inv-nutri" style="margin-top:0.45rem;">' + escapeHtml(rec.nutrition) + '</p>' +
            '<div class="recipe-inv-ings" style="margin-top:0.6rem;">' + ingChips + '</div>' +
          '</div>' +
          '<div class="inv-card-actions">' +
            '<button type="button" class="btn-view-sheet" data-action="open-recipe-in-home" data-id="' + escapeHtml(rec.id) + '">Ver ficha en Inicio</button>' +
            '<button type="button" class="btn-delete-item" data-action="delete-recipe" data-id="' + escapeHtml(rec.id) + '" aria-label="Eliminar ' + escapeHtml(rec.name) + '">Eliminar</button>' +
          '</div>' +
        '</details>'
      );
    }).join('');
  }

  function renderAll(state) {
    renderTabs(state);
    renderQuickPantry(state);
    renderSuggestionsAndSheet(state);
    renderIngredientsInventory(state);
    renderRecipeIngredientSelector(state);
    renderRecipesInventory(state);
  }

  function showFeedback(el, message, isError) {
    if (!el) return;
    el.textContent = message;
    el.className = 'form-feedback ' + (isError ? 'is-error' : 'is-success');
    global.setTimeout(function () {
      if (el.textContent === message) {
        el.textContent = '';
        el.className = 'form-feedback';
      }
    }, 3500);
  }

  function bindEvents() {
    // Navegación Desktop y Móvil
    dom.desktopTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        Store.setTab(btn.getAttribute('data-tab'));
      });
    });

    dom.mobileTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        Store.setTab(btn.getAttribute('data-tab'));
        global.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    if (dom.brandLink) {
      dom.brandLink.addEventListener('click', function (e) {
        e.preventDefault();
        Store.setTab('inicio');
      });
    }

    // Filtros en Despensa rápida
    dom.pantrySearch.addEventListener('input', function (e) {
      Store.setFilter('pantrySearch', e.target.value);
    });

    dom.pantryFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        Store.setFilter('pantryFilter', btn.getAttribute('data-pantry-filter'));
      });
    });

    // Delegación de eventos en Despensa rápida (Inicio)
    dom.quickPantryList.addEventListener('click', function (e) {
      var target = e.target.closest('[data-action]');
      if (!target) return;
      var action = target.getAttribute('data-action');
      var id = target.getAttribute('data-id');
      if (action === 'toggle-available') {
        Store.toggleIngredientAvailable(id);
      } else if (action === 'toggle-priority') {
        Store.toggleIngredientPriority(id);
      }
    });
    dom.quickPantryList.addEventListener('change', function (e) {
      var input = e.target.closest('[data-action="update-quantity"]');
      if (input) Store.updateIngredientQuantity(input.getAttribute('data-id'), input.value);
    });

    // Selección de receta en Sugerencias (Inicio)
    dom.suggestionsList.addEventListener('click', function (e) {
      var target = e.target.closest('[data-action="select-recipe"]');
      if (!target) return;
      Store.setSelectedRecipe(target.getAttribute('data-id'));
    });

    // Filtros en inventario de Ingredientes
    dom.ingInventorySearch.addEventListener('input', function (e) {
      Store.setFilter('ingSearch', e.target.value);
    });
    dom.ingCategoryFilter.addEventListener('change', function (e) {
      Store.setFilter('ingCategory', e.target.value);
    });

    // Acciones en inventario de Ingredientes
    dom.ingredientsInventoryList.addEventListener('click', function (e) {
      var target = e.target.closest('[data-action]');
      if (!target) return;
      var action = target.getAttribute('data-action');
      var id = target.getAttribute('data-id');
      if (action === 'toggle-available') {
        Store.toggleIngredientAvailable(id);
      } else if (action === 'toggle-priority') {
        Store.toggleIngredientPriority(id);
      } else if (action === 'delete-ingredient') {
        Store.deleteIngredient(id);
      }
    });

    // Formulario agregar ingrediente
    dom.formAddIngredient.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(dom.formAddIngredient);
      var name = String(formData.get('name') || '').trim();
      var nutrition = String(formData.get('nutrition') || '').trim();

      if (!name || !nutrition) {
        showFeedback(dom.ingFormFeedback, 'Completa el nombre y el aporte nutricional del ingrediente.', true);
        return;
      }

      Store.addIngredient({
        name: name,
        category: String(formData.get('category') || 'Verduras y Hortalizas'),
        unit: String(formData.get('unit') || 'Unidad'),
        quantity: String(formData.get('quantity') || ''),
        nutrition: nutrition,
        safety: String(formData.get('safety') || ''),
        available: dom.formAddIngredient.querySelector('#ing-available').checked,
        priority: dom.formAddIngredient.querySelector('#ing-priority').checked
      });

      dom.formAddIngredient.reset();
      dom.formAddIngredient.querySelector('#ing-available').checked = true;
      showFeedback(dom.ingFormFeedback, 'Ingrediente agregado y sincronizado con Inicio.', false);
    });

    // Filtros en inventario de Recetas
    dom.recInventorySearch.addEventListener('input', function (e) {
      Store.setFilter('recSearch', e.target.value);
    });
    dom.recCategoryFilter.addEventListener('change', function (e) {
      Store.setFilter('recCategory', e.target.value);
    });

    // Acciones en inventario de Recetas
    dom.recipesInventoryList.addEventListener('click', function (e) {
      var target = e.target.closest('[data-action]');
      if (!target) return;
      var action = target.getAttribute('data-action');
      var id = target.getAttribute('data-id');
      if (action === 'open-recipe-in-home') {
        Store.setSelectedRecipe(id);
        Store.setTab('inicio');
        global.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (action === 'delete-recipe') {
        Store.deleteRecipe(id);
      }
    });

    // Formulario agregar receta
    dom.formAddRecipe.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(dom.formAddRecipe);
      var name = String(formData.get('name') || '').trim();
      var stepsRaw = String(formData.get('steps') || '').trim();
      var nutrition = String(formData.get('nutrition') || '').trim();
      var safety = String(formData.get('safety') || '').trim();

      var selectedIngredients = [];
      dom.recIngredientSelector.querySelectorAll('input[type="checkbox"]:checked').forEach(function (cb) {
        selectedIngredients.push(cb.value);
      });

      if (!name || selectedIngredients.length === 0 || !stepsRaw || !nutrition || !safety) {
        showFeedback(dom.recFormFeedback, 'Completa nombre, al menos un ingrediente, preparación, nutrición e inocuidad.', true);
        return;
      }

      var steps = stepsRaw
        .split(/\r?\n/)
        .map(function (line) {
          return line.replace(/^\d+[.)]\s*/, '').trim();
        })
        .filter(Boolean);

      Store.addRecipe({
        name: name,
        category: String(formData.get('category') || 'Almuerzo'),
        time: formData.get('time'),
        servings: formData.get('servings'),
        calories: formData.get('calories'),
        protein: formData.get('protein'),
        carbs: formData.get('carbs'),
        fat: formData.get('fat'),
        allergens: String(formData.get('allergens') || ''),
        ingredientIds: selectedIngredients,
        steps: steps,
        nutrition: nutrition,
        safety: safety
      });

      dom.formAddRecipe.reset();
      dom.recIngredientSelector.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
        cb.checked = false;
      });
      showFeedback(dom.recFormFeedback, 'Receta guardada y disponible en Inicio.', false);
    });

    // Restaurar datos de ejemplo en Más
  }

  function init() {
    Store.subscribe(renderAll);
    bindEvents();
    renderAll(Store.getState());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);

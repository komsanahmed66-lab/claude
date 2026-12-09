/* Elevate Sportswear — theme scripts (no dependencies) */
(function () {
  'use strict';

  function formatMoney(cents) {
    var format = (window.theme && window.theme.moneyFormat) || '${{amount}}';
    if (typeof cents === 'string') cents = cents.replace('.', '');
    cents = parseInt(cents, 10) || 0;
    function withDelimiters(number, precision, thousands, decimal) {
      var parts = (number / 100).toFixed(precision).split('.');
      var dollars = parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + thousands);
      return dollars + (parts[1] ? decimal + parts[1] : '');
    }
    return format.replace(/\{\{\s*(\w+)\s*\}\}/, function (_, key) {
      switch (key) {
        case 'amount_no_decimals': return withDelimiters(cents, 0, ',', '.');
        case 'amount_with_comma_separator': return withDelimiters(cents, 2, '.', ',');
        case 'amount_no_decimals_with_comma_separator': return withDelimiters(cents, 0, '.', ',');
        case 'amount_with_apostrophe_separator': return withDelimiters(cents, 2, "'", '.');
        default: return withDelimiters(cents, 2, ',', '.');
      }
    });
  }

  /* ---------- Mobile navigation ---------- */
  var mobileNav = document.querySelector('[data-mobile-nav]');
  document.querySelectorAll('[data-menu-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!mobileNav) return;
      mobileNav.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      btn.setAttribute('aria-expanded', 'true');
    });
  });
  document.querySelectorAll('[data-menu-close]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (!mobileNav) return;
      mobileNav.classList.remove('is-open');
      document.body.style.overflow = '';
      document.querySelectorAll('[data-menu-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    });
  });

  /* ---------- Header search toggle ---------- */
  document.querySelectorAll('[data-search-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.querySelector('[data-header-search]');
      if (!panel) return;
      var hidden = panel.hasAttribute('hidden');
      if (hidden) {
        panel.removeAttribute('hidden');
        var input = panel.querySelector('input');
        if (input) input.focus();
      } else {
        panel.setAttribute('hidden', '');
      }
      btn.setAttribute('aria-expanded', String(hidden));
    });
  });

  /* ---------- Quantity steppers ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-qty-change]');
    if (!btn) return;
    var wrap = btn.closest('.qty');
    var input = wrap && wrap.querySelector('input');
    if (!input) return;
    var min = parseInt(input.min || '0', 10);
    var next = Math.max(min, (parseInt(input.value, 10) || 0) + parseInt(btn.dataset.qtyChange, 10));
    input.value = next;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  /* ---------- Cart count ---------- */
  function updateCartCount(count) {
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = count;
      if (count > 0) el.removeAttribute('hidden'); else el.setAttribute('hidden', '');
    });
  }

  /* ---------- Cart toast ---------- */
  var toast = document.querySelector('[data-cart-toast]');
  var toastTimer;
  function showToast(item) {
    if (!toast) return;
    var img = toast.querySelector('[data-toast-img]');
    var title = toast.querySelector('[data-toast-title]');
    var variant = toast.querySelector('[data-toast-variant]');
    if (img) {
      if (item.image) { img.src = item.image + (item.image.indexOf('?') > -1 ? '&' : '?') + 'width=160'; img.alt = item.product_title; img.style.display = ''; }
      else { img.style.display = 'none'; }
    }
    if (title) title.textContent = item.product_title;
    if (variant) variant.textContent = (item.variant_title && item.variant_title !== 'Default Title') ? item.variant_title : formatMoney(item.final_price);
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 5000);
  }
  function hideToast() { if (toast) toast.classList.remove('is-visible'); }
  document.querySelectorAll('[data-toast-close]').forEach(function (b) { b.addEventListener('click', hideToast); });

  /* ---------- AJAX add to cart ---------- */
  document.addEventListener('submit', function (e) {
    var form = e.target.closest('form[data-product-form]');
    if (!form || form.dataset.cartType === 'page' || !window.fetch) return;
    e.preventDefault();
    var btn = form.querySelector('[type="submit"]');
    var errorEl = form.querySelector('[data-product-error]');
    var label = btn ? btn.innerHTML : '';
    if (btn) { btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Adding…'; }
    if (errorEl) errorEl.textContent = '';

    fetch(window.theme.routes.cart_add_url + '.js', {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: new FormData(form)
    })
      .then(function (r) { return r.json().then(function (data) { return { ok: r.ok, data: data }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.data.description || res.data.message || 'Could not add to cart');
        showToast(res.data.items ? res.data.items[0] : res.data);
        return fetch(window.theme.routes.cart_js).then(function (r) { return r.json(); });
      })
      .then(function (cart) { if (cart) updateCartCount(cart.item_count); })
      .catch(function (err) { if (errorEl) errorEl.textContent = err.message; })
      .finally(function () {
        if (btn) { btn.removeAttribute('aria-disabled'); btn.innerHTML = label; }
      });
  });

  /* ---------- Variant picker ---------- */
  document.querySelectorAll('[data-product]').forEach(function (root) {
    var jsonEl = root.querySelector('[data-product-json]');
    if (!jsonEl) return;
    var product;
    try { product = JSON.parse(jsonEl.textContent); } catch (err) { return; }
    var idInput = root.querySelector('[data-variant-id]');
    var priceEl = root.querySelector('[data-price]');
    var submit = root.querySelector('[data-add-button]');
    var addLabel = submit ? submit.dataset.addLabel : 'Add to cart';
    var soldLabel = submit ? submit.dataset.soldLabel : 'Sold out';

    function selectedOptions() {
      return Array.prototype.map.call(root.querySelectorAll('[data-option-index]'), function (fs) {
        var checked = fs.querySelector('input:checked');
        return checked ? checked.value : null;
      });
    }

    function markAvailability(selected) {
      root.querySelectorAll('[data-option-index]').forEach(function (fs) {
        var idx = parseInt(fs.dataset.optionIndex, 10);
        fs.querySelectorAll('input').forEach(function (input) {
          var test = selected.slice(); test[idx] = input.value;
          var match = product.variants.some(function (v) {
            return v.available && v.options.every(function (o, i) { return o === test[i]; });
          });
          var lab = fs.querySelector('label[for="' + input.id + '"]');
          if (lab) lab.classList.toggle('is-unavailable', !match);
        });
        var legendVal = fs.querySelector('[data-option-value]');
        var c = fs.querySelector('input:checked');
        if (legendVal && c) legendVal.textContent = c.value;
      });
    }

    function update() {
      var selected = selectedOptions();
      var variant = product.variants.find(function (v) {
        return v.options.every(function (o, i) { return o === selected[i]; });
      });
      markAvailability(selected);
      if (!submit) return;
      if (!variant) {
        submit.setAttribute('disabled', '');
        submit.textContent = 'Unavailable';
        return;
      }
      if (idInput) idInput.value = variant.id;
      if (priceEl) {
        var onSale = variant.compare_at_price && variant.compare_at_price > variant.price;
        priceEl.classList.toggle('price--sale', !!onSale);
        priceEl.innerHTML = '<span class="price__current">' + formatMoney(variant.price) + '</span>' +
          (onSale ? '<span class="price__compare">' + formatMoney(variant.compare_at_price) + '</span>' : '');
      }
      if (variant.available) { submit.removeAttribute('disabled'); submit.textContent = addLabel; }
      else { submit.setAttribute('disabled', ''); submit.textContent = soldLabel; }

      if (variant.featured_media && variant.featured_media.id) {
        var mediaEl = root.querySelector('[data-media-id="' + variant.featured_media.id + '"]');
        var gallery = root.querySelector('[data-gallery]');
        if (mediaEl && gallery && gallery.firstElementChild !== mediaEl) {
          gallery.insertBefore(mediaEl, gallery.firstElementChild);
        }
      }
      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('variant', variant.id);
        window.history.replaceState({}, '', url.toString());
      }
    }

    root.addEventListener('change', function (e) {
      if (e.target.closest('[data-option-index]')) update();
    });
    markAvailability(selectedOptions());
  });

  /* ---------- Cart page: auto-submit quantity changes ---------- */
  var cartForm = document.querySelector('[data-cart-form]');
  if (cartForm) {
    var t;
    cartForm.addEventListener('change', function (e) {
      if (!e.target.matches('[data-cart-qty]')) return;
      clearTimeout(t);
      t = setTimeout(function () { cartForm.submit(); }, 400);
    });
  }

  /* ---------- Collection: sort + filters auto-submit ---------- */
  document.querySelectorAll('[data-filter-form]').forEach(function (form) {
    form.addEventListener('change', function (e) {
      if (e.target.matches('input[type="number"]')) return;
      form.submit();
    });
  });
})();

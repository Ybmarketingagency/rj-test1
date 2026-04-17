// Standalone search data + logic - inline in every page
(function() {
    var searchInput = document.getElementById('searchInput');
    var searchResults = document.getElementById('searchResults');
    var searchForm = searchInput ? searchInput.closest('form') : null;
    var searchButton = searchForm ? searchForm.querySelector('.search-inline-btn') : null;
    if (!searchInput || !searchResults) return;

    // Detect if in subfolder
    var inSub = window.location.pathname.indexOf('/reparatie/') !== -1 ||
                window.location.pathname.indexOf('/producten/') !== -1;
    var base = inSub ? '../' : '';

    function m(title, slug, icon, brand) {
        return {
            title: title,
            url: base + 'reparatie/' + slug + '.html',
            icon: icon,
            brand: brand
        };
    }

    var data = [
        // Apple
        m('iPhone 16 Pro Max', 'apple-iphone-16-pro-max', 'fab fa-apple', 'Apple'),
        m('iPhone 16 Pro', 'apple-iphone-16-pro', 'fab fa-apple', 'Apple'),
        m('iPhone 16 Plus', 'apple-iphone-16-plus', 'fab fa-apple', 'Apple'),
        m('iPhone 16', 'apple-iphone-16', 'fab fa-apple', 'Apple'),
        m('iPhone 15 Pro Max', 'apple-iphone-15-pro-max', 'fab fa-apple', 'Apple'),
        m('iPhone 15 Pro', 'apple-iphone-15-pro', 'fab fa-apple', 'Apple'),
        m('iPhone 15 Plus', 'apple-iphone-15-plus', 'fab fa-apple', 'Apple'),
        m('iPhone 15', 'apple-iphone-15', 'fab fa-apple', 'Apple'),
        m('iPhone 14 Pro Max', 'apple-iphone-14-pro-max', 'fab fa-apple', 'Apple'),
        m('iPhone 14 Pro', 'apple-iphone-14-pro', 'fab fa-apple', 'Apple'),
        m('iPhone 14 Plus', 'apple-iphone-14-plus', 'fab fa-apple', 'Apple'),
        m('iPhone 14', 'apple-iphone-14', 'fab fa-apple', 'Apple'),
        m('iPhone 13 Pro Max', 'apple-iphone-13-pro-max', 'fab fa-apple', 'Apple'),
        m('iPhone 13 Pro', 'apple-iphone-13-pro', 'fab fa-apple', 'Apple'),
        m('iPhone 13', 'apple-iphone-13', 'fab fa-apple', 'Apple'),
        m('iPhone 13 Mini', 'apple-iphone-13-mini', 'fab fa-apple', 'Apple'),
        m('iPhone 12 Pro Max', 'apple-iphone-12-pro-max', 'fab fa-apple', 'Apple'),
        m('iPhone 12 Pro', 'apple-iphone-12-pro', 'fab fa-apple', 'Apple'),
        m('iPhone 12', 'apple-iphone-12', 'fab fa-apple', 'Apple'),
        m('iPhone 12 Mini', 'apple-iphone-12-mini', 'fab fa-apple', 'Apple'),
        m('iPhone 11 Pro Max', 'apple-iphone-11-pro-max', 'fab fa-apple', 'Apple'),
        m('iPhone 11 Pro', 'apple-iphone-11-pro', 'fab fa-apple', 'Apple'),
        m('iPhone 11', 'apple-iphone-11', 'fab fa-apple', 'Apple'),
        m('iPhone SE 2022', 'apple-iphone-se-2022', 'fab fa-apple', 'Apple'),
        m('iPhone SE 2020', 'apple-iphone-se-2020', 'fab fa-apple', 'Apple'),
        m('iPhone XS Max', 'apple-iphone-xs-max', 'fab fa-apple', 'Apple'),
        m('iPhone XS', 'apple-iphone-xs', 'fab fa-apple', 'Apple'),
        m('iPhone XR', 'apple-iphone-xr', 'fab fa-apple', 'Apple'),
        m('iPhone X', 'apple-iphone-x', 'fab fa-apple', 'Apple'),
        m('iPhone 8 Plus', 'apple-iphone-8-plus', 'fab fa-apple', 'Apple'),
        m('iPhone 8', 'apple-iphone-8', 'fab fa-apple', 'Apple'),
        // Samsung
        m('Galaxy S26 Ultra', 'samsung-galaxy-s26-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S26 Plus', 'samsung-galaxy-s26-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S26', 'samsung-galaxy-s26', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S25 Ultra', 'samsung-galaxy-s25-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S25 Plus', 'samsung-galaxy-s25-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S25', 'samsung-galaxy-s25', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S24 Ultra', 'samsung-galaxy-s24-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S24 Plus', 'samsung-galaxy-s24-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S24', 'samsung-galaxy-s24', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S23 Ultra', 'samsung-galaxy-s23-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S23 Plus', 'samsung-galaxy-s23-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S23', 'samsung-galaxy-s23', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S22 Ultra', 'samsung-galaxy-s22-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S22 Plus', 'samsung-galaxy-s22-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S22', 'samsung-galaxy-s22', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S21 Ultra', 'samsung-galaxy-s21-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S21 Plus', 'samsung-galaxy-s21-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S21', 'samsung-galaxy-s21', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S20 Ultra', 'samsung-galaxy-s20-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S20 Plus', 'samsung-galaxy-s20-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S20', 'samsung-galaxy-s20', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy A57', 'samsung-galaxy-a57', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy A56', 'samsung-galaxy-a56', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy A55', 'samsung-galaxy-a55', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy A54', 'samsung-galaxy-a54', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy A53', 'samsung-galaxy-a53', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy A52', 'samsung-galaxy-a52', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy Z Flip 7', 'samsung-galaxy-z-flip-7', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy Z Flip 6', 'samsung-galaxy-z-flip-6', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy Z Flip 5', 'samsung-galaxy-z-flip-5', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy Z Flip 4', 'samsung-galaxy-z-flip-4', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy Z Fold 8', 'samsung-galaxy-z-fold-8', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy Z Fold 7', 'samsung-galaxy-z-fold-7', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy Z Fold 6', 'samsung-galaxy-z-fold-6', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy Z Fold 5', 'samsung-galaxy-z-fold-5', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy Z Fold 4', 'samsung-galaxy-z-fold-4', 'fas fa-mobile-alt', 'Samsung'),
        // Google
        m('Pixel 10 Pro XL', 'google-pixel-10-pro-xl', 'fab fa-google', 'Google'),
        m('Pixel 10 Pro', 'google-pixel-10-pro', 'fab fa-google', 'Google'),
        m('Pixel 10', 'google-pixel-10', 'fab fa-google', 'Google'),
        m('Pixel 9 Pro XL', 'google-pixel-9-pro-xl', 'fab fa-google', 'Google'),
        m('Pixel 9 Pro', 'google-pixel-9-pro', 'fab fa-google', 'Google'),
        m('Pixel 9', 'google-pixel-9', 'fab fa-google', 'Google'),
        m('Pixel 8 Pro', 'google-pixel-8-pro', 'fab fa-google', 'Google'),
        m('Pixel 8', 'google-pixel-8', 'fab fa-google', 'Google'),
        m('Pixel 7 Pro', 'google-pixel-7-pro', 'fab fa-google', 'Google'),
        m('Pixel 7', 'google-pixel-7', 'fab fa-google', 'Google'),
        m('Pixel 6 Pro', 'google-pixel-6-pro', 'fab fa-google', 'Google'),
        m('Pixel 6', 'google-pixel-6', 'fab fa-google', 'Google'),
        m('Pixel 5', 'google-pixel-5', 'fab fa-google', 'Google'),
        // Oppo
        m('Oppo Find X9 Pro', 'oppo-find-x9-pro', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Find X9', 'oppo-find-x9', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Find X8 Pro', 'oppo-find-x8-pro', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Find X8', 'oppo-find-x8', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Find X7 Ultra', 'oppo-find-x7-ultra', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Find X7', 'oppo-find-x7', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Find X6 Pro', 'oppo-find-x6-pro', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Find X6', 'oppo-find-x6', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Find X5 Pro', 'oppo-find-x5-pro', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Find X5', 'oppo-find-x5', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Reno 15 Pro Max', 'oppo-reno-15-pro-max', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Reno 15 Pro', 'oppo-reno-15-pro', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Reno 15', 'oppo-reno-15', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Reno 14 Pro', 'oppo-reno-14-pro', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Reno 14', 'oppo-reno-14', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Reno 13 Pro', 'oppo-reno-13-pro', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Reno 13', 'oppo-reno-13', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Reno 12 Pro', 'oppo-reno-12-pro', 'fas fa-mobile-alt', 'Oppo'),
        m('Oppo Reno 12', 'oppo-reno-12', 'fas fa-mobile-alt', 'Oppo'),
        // Brand pages
        { title: 'Alle Apple / iPhone modellen', url: base + 'apple.html', icon: 'fab fa-apple', brand: 'Apple' },
        { title: 'Alle Samsung modellen', url: base + 'samsung.html', icon: 'fas fa-mobile-alt', brand: 'Samsung' },
        { title: 'Alle Google Pixel modellen', url: base + 'google-pixel.html', icon: 'fab fa-google', brand: 'Google' },
        { title: 'Alle OPPO modellen', url: base + 'oppo.html', icon: 'fas fa-mobile-alt', brand: 'OPPO' },
        // Services / Pages
        { title: 'Scherm Reparatie', url: base + 'index.html#diensten', icon: 'fas fa-mobile-screen', brand: 'scherm glas display' },
        { title: 'Batterij Vervangen', url: base + 'index.html#diensten', icon: 'fas fa-battery-full', brand: 'batterij accu' },
        { title: 'Oplaadpoort', url: base + 'index.html#diensten', icon: 'fas fa-plug', brand: 'oplaad laadpoort' },
        { title: 'Software & OS', url: base + 'index.html#diensten', icon: 'fas fa-laptop-code', brand: 'software ios android windows' },
        { title: 'Camera Reparatie', url: base + 'index.html#diensten', icon: 'fas fa-camera', brand: 'camera lens' },
        { title: 'Afspraak Maken', url: base + 'afronden.html', icon: 'fas fa-calendar-check', brand: 'afspraak contact' },
        { title: 'Contact', url: base + 'index.html#contact', icon: 'fas fa-phone', brand: 'contact bellen' },
        { title: 'iPhones te koop', url: base + 'producten/iphone-telefoons.html', icon: 'fas fa-mobile-alt', brand: 'kopen tweedehands' },
        { title: 'Android telefoons te koop', url: base + 'producten/android-telefoons.html', icon: 'fab fa-android', brand: 'kopen' },
        { title: 'Tablets & iPads te koop', url: base + 'producten/tablets-ipads.html', icon: 'fas fa-tablet-alt', brand: 'kopen' },
        { title: 'Laptops & MacBooks', url: base + 'producten/laptops-macbooks.html', icon: 'fas fa-laptop', brand: 'kopen' }
    ];

    function getMatches(q) {
        if (!q || q.length < 1) {
            return [];
        }

        var normalizedQuery = q.toLowerCase().trim();
        var words = normalizedQuery.split(/\s+/).filter(Boolean);
        var matches = [];
        for (var i = 0; i < data.length; i++) {
            var item = data[i];
            var hay = (item.title + ' ' + (item.brand || '')).toLowerCase();
            var ok = true;
            for (var w = 0; w < words.length; w++) {
                if (hay.indexOf(words[w]) === -1) { ok = false; break; }
            }
            if (ok) {
                // Score
                var score = 20;
                var titleLower = item.title.toLowerCase();
                if (titleLower === normalizedQuery) score = 100;
                else if (titleLower.indexOf(normalizedQuery) === 0) score = 80;
                else if (titleLower.indexOf(normalizedQuery) !== -1) score = 60;
                matches.push({ item: item, score: score });
            }
        }
        matches.sort(function(a, b) { return b.score - a.score; });
        return matches.slice(0, 10);
    }

    function render(q) {
        if (!q || q.length < 1) {
            searchResults.innerHTML = '';
            return [];
        }

        var matches = getMatches(q);
        if (matches.length === 0) {
            searchResults.innerHTML = '<div class="search-no-results">Geen resultaten voor "' + q + '"</div>';
        } else {
            var html = '';
            for (var k = 0; k < matches.length; k++) {
                var it = matches[k].item;
                html += '<a href="' + it.url + '" class="search-result-item"><i class="' + it.icon + '"></i> ' + it.title + '</a>';
            }
            searchResults.innerHTML = html;
        }

        return matches;
    }

    function submitSearch() {
        var query = searchInput.value.trim();
        if (!query) {
            searchInput.focus();
            return;
        }

        var matches = render(query);
        if (matches.length > 0) {
            window.location.href = matches[0].item.url;
        }
    }

    searchInput.addEventListener('input', function() {
        render(searchInput.value.trim());
    });

    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            submitSearch();
        }
    });

    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitSearch();
        });
    }

    if (searchButton) {
        searchButton.addEventListener('click', function() {
            submitSearch();
        });
    }

    // Close on outside click
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-wrapper')) {
            searchResults.innerHTML = '';
        }
    });
})();

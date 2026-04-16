// ========== MOBILE MENU (runs FIRST, wrapped to prevent errors blocking it) ==========
(function initMobileMenu() {
    function bindHamburger() {
        // Direct binding on the button (more reliable than document delegation)
        const toggleBtn = document.getElementById('mobileToggle');
        const navBottomEl = document.querySelector('.nav-bottom');
        if (!toggleBtn) return;

        function toggle(e) {
            if (e) { e.preventDefault(); e.stopPropagation(); }
            toggleBtn.classList.toggle('active');
            if (navBottomEl) navBottomEl.classList.toggle('active');
        }

        // Bind click + touchstart for max compatibility
        toggleBtn.addEventListener('click', toggle);
        toggleBtn.addEventListener('touchstart', function(e) {
            e.preventDefault();
            toggle(e);
        }, { passive: false });

        // Close menu on nav link click (not dropdown-toggle)
        document.addEventListener('click', function(e) {
            const link = e.target.closest('.nav-links a:not(.dropdown-toggle)');
            if (link) {
                toggleBtn.classList.remove('active');
                if (navBottomEl) navBottomEl.classList.remove('active');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindHamburger);
    } else {
        bindHamburger();
    }
})();

// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.getElementById('navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Keep references for other parts of script
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
const navBottom = document.querySelector('.nav-bottom');

// ========== DROPDOWN MENU ==========
document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const dropdown = toggle.closest('.dropdown');
        dropdown.classList.toggle('open');
    });
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
    }
});

// ========== SEARCH (Inline) ==========
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

if (searchInput) {
    // Detect if we are in a subfolder (reparatie/, producten/) to adjust paths
    const inSubfolder = window.location.pathname.includes('/reparatie/') || window.location.pathname.includes('/producten/');
    const base = inSubfolder ? '../' : '';

    // Helper to build model entries
    const m = (title, slug, icon, brand) => ({
        title: title,
        url: base + 'reparatie/' + slug + '.html',
        icon: icon,
        brand: brand,
        keywords: (title + ' ' + brand + ' reparatie').toLowerCase()
    });

    const searchData = [
        // ===== APPLE iPhone =====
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

        // ===== SAMSUNG =====
        m('Galaxy S26 Ultra', 'samsung-galaxy-s26-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S26+', 'samsung-galaxy-s26-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S26', 'samsung-galaxy-s26', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S25 Ultra', 'samsung-galaxy-s25-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S25+', 'samsung-galaxy-s25-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S25', 'samsung-galaxy-s25', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S24 Ultra', 'samsung-galaxy-s24-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S24+', 'samsung-galaxy-s24-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S24', 'samsung-galaxy-s24', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S23 Ultra', 'samsung-galaxy-s23-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S23+', 'samsung-galaxy-s23-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S23', 'samsung-galaxy-s23', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S22 Ultra', 'samsung-galaxy-s22-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S22+', 'samsung-galaxy-s22-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S22', 'samsung-galaxy-s22', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S21 Ultra', 'samsung-galaxy-s21-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S21+', 'samsung-galaxy-s21-plus', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S21', 'samsung-galaxy-s21', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S20 Ultra', 'samsung-galaxy-s20-ultra', 'fas fa-mobile-alt', 'Samsung'),
        m('Galaxy S20+', 'samsung-galaxy-s20-plus', 'fas fa-mobile-alt', 'Samsung'),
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

        // ===== GOOGLE PIXEL =====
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

        // ===== OPPO =====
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

        // ===== BRAND OVERVIEW PAGES =====
        { title: 'Alle Apple / iPhone modellen', url: base + 'apple.html', icon: 'fab fa-apple', keywords: 'apple iphone modellen overzicht' },
        { title: 'Alle Samsung Galaxy modellen', url: base + 'samsung.html', icon: 'fas fa-mobile-alt', keywords: 'samsung galaxy modellen overzicht' },
        { title: 'Alle Google Pixel modellen', url: base + 'google-pixel.html', icon: 'fab fa-google', keywords: 'google pixel modellen overzicht' },
        { title: 'Alle OPPO modellen', url: base + 'oppo.html', icon: 'fas fa-mobile-alt', keywords: 'oppo modellen overzicht' },

        // ===== SERVICES =====
        { title: 'Scherm Reparatie', url: base + 'index.html#diensten', icon: 'fas fa-mobile-screen', keywords: 'scherm glas display lcd oled reparatie vervangen' },
        { title: 'Batterij Vervangen', url: base + 'index.html#diensten', icon: 'fas fa-battery-full', keywords: 'batterij accu vervangen leeg snel' },
        { title: 'Oplaadpoort Reparatie', url: base + 'index.html#diensten', icon: 'fas fa-plug', keywords: 'oplaadpoort laadpoort usb-c lightning laden' },
        { title: 'Software & OS Installatie', url: base + 'index.html#diensten', icon: 'fas fa-laptop-code', keywords: 'software os ios android windows installatie virus' },
        { title: 'Gegevensherstel', url: base + 'index.html#diensten', icon: 'fas fa-database', keywords: 'data gegevens herstel foto contact recovery' },
        { title: 'Achterkant Glas Vervangen', url: base + 'index.html#diensten', icon: 'fas fa-shield-halved', keywords: 'achterkant back glas cover vervangen' },
        { title: 'Camera Reparatie', url: base + 'index.html#diensten', icon: 'fas fa-camera', keywords: 'camera lens module reparatie' },
        { title: 'Luidspreker / Speaker', url: base + 'index.html#diensten', icon: 'fas fa-volume-up', keywords: 'speaker luidspreker geluid' },

        // ===== PRODUCTEN =====
        { title: 'iPhones te koop', url: base + 'producten/iphone-telefoons.html', icon: 'fas fa-mobile-alt', keywords: 'iphone kopen tweedehands refurbished' },
        { title: 'Android telefoons te koop', url: base + 'producten/android-telefoons.html', icon: 'fab fa-android', keywords: 'android samsung oppo kopen tweedehands' },
        { title: 'Tablets & iPads te koop', url: base + 'producten/tablets-ipads.html', icon: 'fas fa-tablet-alt', keywords: 'tablet ipad kopen' },
        { title: 'Laptops & MacBooks te koop', url: base + 'producten/laptops-macbooks.html', icon: 'fas fa-laptop', keywords: 'laptop macbook windows apple kopen' },

        // ===== NAVIGATION =====
        { title: 'Afspraak maken', url: base + 'afronden.html', icon: 'fas fa-calendar-check', keywords: 'afspraak maken contact bellen whatsapp' },
        { title: 'Contact & Bezoek Ons', url: base + 'index.html#contact', icon: 'fas fa-phone', keywords: 'contact bellen bezoek adres weversstraat lelystad' },
        { title: 'Over Ons', url: base + 'index.html#over-ons', icon: 'fas fa-info-circle', keywords: 'over ons about wij team bedrijf' },
        { title: 'Werkwijze', url: base + 'index.html#werkwijze', icon: 'fas fa-list-ol', keywords: 'werkwijze proces stappen hoe werkt' },
    ];

    // Smart search: split query into words, all words must match somewhere
    function smartMatch(query, item) {
        const haystack = (item.title + ' ' + (item.keywords || '') + ' ' + (item.brand || '')).toLowerCase();
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        return words.every(word => haystack.includes(word));
    }

    // Score matches (exact title match > brand match > keyword match)
    function scoreMatch(query, item) {
        const titleLower = item.title.toLowerCase();
        const q = query.toLowerCase();
        if (titleLower === q) return 100;
        if (titleLower.startsWith(q)) return 80;
        if (titleLower.includes(q)) return 60;
        if ((item.brand || '').toLowerCase().includes(q)) return 40;
        return 20;
    }

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim();
        if (query.length < 1) {
            searchResults.innerHTML = '';
            return;
        }

        const matches = searchData
            .filter(item => smartMatch(query, item))
            .map(item => ({ item, score: scoreMatch(query, item) }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 10) // max 10 results
            .map(x => x.item);

        if (matches.length === 0) {
            searchResults.innerHTML = '<div class="search-no-results">Geen resultaten gevonden voor "' + query + '"</div>';
        } else {
            searchResults.innerHTML = matches.map(item =>
                `<a href="${item.url}" class="search-result-item"><i class="${item.icon}"></i> ${item.title}</a>`
            ).join('');
        }
    });

    // Close results on click outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-wrapper')) {
            searchResults.innerHTML = '';
        }
    });
}

// ========== ACTIVE NAV LINK ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"], .nav-links a[href="index.html#${id}"]`);

        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        }
    });
});

// ========== COUNTER ANIMATION ==========
const counters = document.querySelectorAll('.stat-number');
let countersAnimated = false;

function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();

        counter.textContent = '0';

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            counter.textContent = Math.floor(target * eased);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        }

        requestAnimationFrame(update);
    });
}

// Fallback: start counters after 2s if observer didn't trigger
setTimeout(() => { animateCounters(); }, 2000);

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.05,
    rootMargin: '0px 0px 0px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');

            // Trigger counter animation when hero stats are visible
            if (entry.target.closest('.hero-stats') || entry.target.classList.contains('hero-stats')) {
                animateCounters();
            }

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// CSS class for animation
const style = document.createElement('style');
style.textContent = `
    .scroll-animate {
        opacity: 0;
        transform: translateY(24px);
        transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .scroll-animate.animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Observe elements
document.querySelectorAll('.service-card, .product-card, .step, .tip-card, .contact-card, .about-feature, .about-stat-card, .brand-item, .hero-stats').forEach((el, i) => {
    el.classList.add('scroll-animate');
    observer.observe(el);
});

// Add stagger delay to grid items
document.querySelectorAll('.services-grid, .products-grid, .tips-grid, .brands-track, .contact-cards, .about-card-stack').forEach(grid => {
    Array.from(grid.children).forEach((child, index) => {
        child.style.transitionDelay = `${index * 0.08}s`;
    });
});

// ========== SMOOTH SCROLL FOR ALL ANCHOR LINKS ==========
document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        // Extract the hash part
        const hash = href.includes('#') ? '#' + href.split('#')[1] : null;
        if (!hash) return;

        // If it's a link to another page (e.g. index.html#diensten), let browser handle it
        const page = href.split('#')[0];
        if (page && !window.location.pathname.endsWith(page) && page !== '') return;

        e.preventDefault();
        const target = document.querySelector(hash);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== PRODUCTEN TE KOOP (Google Sheets) ==========
const SHEET_ID = 'JOUW_GOOGLE_SHEET_ID_HIER'; // Vervang met je echte Sheet ID
const SHEET_NAME = 'Blad1';
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${SHEET_NAME}`;

const shopGrid = document.getElementById('shopGrid');
const shopEmpty = document.getElementById('shopEmpty');

if (shopGrid) {
    // Load products from Google Sheets
    async function loadProducts() {
        try {
            const response = await fetch(SHEET_URL);
            const text = await response.text();
            // Google returns JSONP-like format, extract JSON
            const json = JSON.parse(text.substring(47).slice(0, -2));
            const rows = json.table.rows;
            const cols = json.table.cols;

            const products = rows.map(row => ({
                titel: row.c[0]?.v || '',
                beschrijving: row.c[1]?.v || '',
                prijs: row.c[2]?.v || '',
                foto: row.c[3]?.v || '',
                categorie: row.c[4]?.v || 'overig'
            })).filter(p => p.titel);

            renderProducts(products);
            window._shopProducts = products;
        } catch (err) {
            // If Sheet not configured, show demo products
            const PLACEHOLDER = 'https://i.imgur.com/hbcjfKA.png';
            const demoProducts = [
                { titel: 'iPhone 13 - 128GB', beschrijving: 'Refurbished, goede staat', prijs: '€349', foto: PLACEHOLDER, categorie: 'telefoon' },
                { titel: 'Samsung Galaxy A54', beschrijving: 'Tweedehands, nieuwstaat', prijs: '€249', foto: PLACEHOLDER, categorie: 'telefoon' },
                { titel: 'iPad Air 4e gen', beschrijving: '64GB, WiFi, Space Gray', prijs: '€299', foto: PLACEHOLDER, categorie: 'tablet' },
                { titel: 'MacBook Air M1', beschrijving: '8GB RAM, 256GB SSD', prijs: '€649', foto: PLACEHOLDER, categorie: 'laptop' },
                { titel: 'iPhone hoesje siliconen', beschrijving: 'Diverse kleuren beschikbaar', prijs: '€15', foto: PLACEHOLDER, categorie: 'accessoire' },
                { titel: 'Samsung Galaxy S23', beschrijving: 'Refurbished, krasvrij', prijs: '€449', foto: PLACEHOLDER, categorie: 'telefoon' },
                { titel: 'Screen Protector', beschrijving: 'Gehard glas, alle modellen', prijs: '€10', foto: PLACEHOLDER, categorie: 'accessoire' },
                { titel: 'Lenovo ThinkPad T480', beschrijving: 'i5, 8GB, 256GB SSD', prijs: '€299', foto: PLACEHOLDER, categorie: 'laptop' },
            ];
            renderProducts(demoProducts);
            window._shopProducts = demoProducts;
        }
    }

    function renderProducts(products, filter = 'all') {
        const filtered = filter === 'all' ? products : products.filter(p => p.categorie.toLowerCase() === filter);

        if (filtered.length === 0) {
            shopGrid.innerHTML = '';
            shopEmpty.style.display = 'block';
            return;
        }

        shopEmpty.style.display = 'none';
        shopGrid.innerHTML = filtered.map(p => `
            <div class="shop-item" data-category="${p.categorie}">
                <div class="shop-item-img">
                    ${p.foto ? `<img src="${p.foto}" alt="${p.titel}" loading="lazy" onerror="this.parentElement.innerHTML='<i class=\\'fas fa-image no-img\\'></i>'">` : '<i class="fas fa-image no-img"></i>'}
                </div>
                <div class="shop-item-info">
                    <span class="shop-item-category">${p.categorie}</span>
                    <h4>${p.titel}</h4>
                    <p>${p.beschrijving}</p>
                    <div class="shop-item-price">${p.prijs}</div>
                </div>
            </div>
        `).join('');
    }

    // Filter buttons
    document.querySelectorAll('.shop-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.shop-filter').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            if (window._shopProducts) {
                renderProducts(window._shopProducts, filter);
            }
        });
    });

    loadProducts();
}

// ========== INITIAL STATE ==========
// Trigger scroll check on load
window.dispatchEvent(new Event('scroll'));

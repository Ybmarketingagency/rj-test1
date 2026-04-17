// ========== NAVBAR SCROLL EFFECT ==========
(function() {
    try {
        var navbar = document.getElementById('navbar');
        if (navbar) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
        }
    } catch(err) { console.error('Navbar scroll error:', err); }
})();

// ========== DESKTOP DROPDOWN MENU (hover) ==========
(function() {
    try {
        // Desktop: hover already handles it via CSS
        // Mobile: inline script handles it
        // This only adds "close on outside click" for desktop
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.dropdown')) {
                var openDropdowns = document.querySelectorAll('.dropdown.open');
                for (var i = 0; i < openDropdowns.length; i++) {
                    openDropdowns[i].classList.remove('open');
                }
            }
        });
    } catch(err) { console.error('Dropdown error:', err); }
})();


// ========== ACTIVE NAV LINK ON SCROLL ==========
(function() { try {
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
} catch(err) { console.error('Active nav error:', err); } })();

// ========== COUNTER ANIMATION ==========
(function() { try {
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
window._animateCounters = animateCounters;
} catch(err) { console.error('Counter error:', err); } })();

// ========== SCROLL ANIMATIONS ==========
(function() { try {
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
                if (window._animateCounters) window._animateCounters();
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
} catch(err) { console.error('Scroll animations error:', err); } })();

// ========== SMOOTH SCROLL FOR ALL ANCHOR LINKS ==========
(function() { try {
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
} catch(err) { console.error('Smooth scroll error:', err); } })();

// ========== PRODUCTEN TE KOOP (Google Sheets) ==========
(function() { try {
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
} catch(err) { console.error('Shop error:', err); } })();

// ========== INITIAL STATE ==========
(function() { try {
window.dispatchEvent(new Event('scroll'));
} catch(err) { console.error('Init error:', err); } })();

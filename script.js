// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    const navBottom = document.querySelector('.nav-bottom');

    if (!mobileToggle) return;

    // Toggle function
    function toggleMenu(e) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        mobileToggle.classList.toggle('active');
        if (navBottom) navBottom.classList.toggle('active');
    }

    // Support both click and touch
    mobileToggle.addEventListener('click', toggleMenu);
    mobileToggle.addEventListener('touchend', function(e) {
        e.preventDefault();
        toggleMenu();
    }, { passive: false });

    // Close menu on link click (but not dropdown toggles)
    if (navLinks) {
        navLinks.querySelectorAll('a:not(.dropdown-toggle)').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                if (navBottom) navBottom.classList.remove('active');
            });
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar') && navBottom && navBottom.classList.contains('active')) {
            mobileToggle.classList.remove('active');
            navBottom.classList.remove('active');
        }
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
} else {
    initMobileMenu();
}

// Keep these references for other parts of script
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
    const searchData = [
        { title: 'Apple / iPhone Reparatie', url: 'apple.html', icon: 'fab fa-apple' },
        { title: 'Samsung Reparatie', url: 'samsung.html', icon: 'fas fa-mobile-alt' },
        { title: 'Google Pixel Reparatie', url: 'google-pixel.html', icon: 'fab fa-google' },
        { title: 'OPPO Reparatie', url: 'oppo.html', icon: 'fas fa-mobile-alt' },
        { title: 'Scherm Reparatie', url: 'index.html#diensten', icon: 'fas fa-mobile-screen' },
        { title: 'Batterij Vervangen', url: 'index.html#diensten', icon: 'fas fa-battery-full' },
        { title: 'Oplaadpoort Reparatie', url: 'index.html#diensten', icon: 'fas fa-plug' },
        { title: 'Software & OS Installatie', url: 'index.html#diensten', icon: 'fas fa-laptop-code' },
        { title: 'Gegevensherstel', url: 'index.html#diensten', icon: 'fas fa-database' },
        { title: 'Achterkant Glas Vervangen', url: 'index.html#diensten', icon: 'fas fa-shield-halved' },
        { title: 'Tablets & iPads', url: 'index.html#producten', icon: 'fas fa-tablet-alt' },
        { title: 'Laptops & MacBooks', url: 'index.html#producten', icon: 'fas fa-laptop' },
        { title: 'Contact & Afspraak', url: 'index.html#contact', icon: 'fas fa-phone' },
        { title: 'Over Ons', url: 'index.html#over-ons', icon: 'fas fa-info-circle' },
    ];

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }

        const matches = searchData.filter(item =>
            item.title.toLowerCase().includes(query)
        );

        if (matches.length === 0) {
            searchResults.innerHTML = '<div class="search-no-results">Geen resultaten gevonden</div>';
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

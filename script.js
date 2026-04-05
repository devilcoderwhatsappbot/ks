// 1. Precise Preloader Animation (Wait for drawing to finish)
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 3200); 
});

// 2. Bilingual Switcher (FIXED Font Bug)
const langBtn = document.getElementById('lang-btn');
const body = document.body;
const searchInput = document.getElementById('search-input');
let currentLang = 'en'; 

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'si' : 'en';
    
    // Update Button
    langBtn.innerText = currentLang === 'en' ? 'සිං' : 'EN';
    
    // Toggle body class for font
    body.classList.toggle('sinhala-active', currentLang === 'si');

    // Update ALL elements with bilingual data attributes
    document.querySelectorAll('[data-en]').forEach(el => {
        el.innerHTML = el.getAttribute(`data-${currentLang}`);
        
        // Keep specific <span> color stylings safe during translation
        if (el.tagName === 'H1' && currentLang === 'en') {
            el.innerHTML = "Freshness & Quality You Can <br><span>Trust</span>";
        }
        if (el.tagName === 'H1' && currentLang === 'si') {
            el.innerHTML = "ඔබට විශ්වාස කළ හැකි නැවුම් බව සහ <br><span>ප්‍රමිතිය</span>";
        }
        if (el.innerHTML.includes('Deals & Offers') || el.innerHTML.includes('වට්ටම් සහ දීමනා')) {
            el.innerHTML = currentLang === 'en' ? 'Exclusive <span>Deals & Offers</span>' : 'විශේෂ <span>වට්ටම් සහ දීමනා</span>';
        }
        if (el.innerHTML.includes('Quality & Services') || el.innerHTML.includes('ප්‍රමිතිය සහ සේවාවන්')) {
            el.innerHTML = currentLang === 'en' ? 'Our <span>Quality & Services</span>' : 'අපගේ <span>ප්‍රමිතිය සහ සේවාවන්</span>';
        }
    });

    if(searchInput) {
        searchInput.placeholder = searchInput.getAttribute(`data-placeholder-${currentLang}`);
    }
});

// 3. Dark/Light Mode (DEFAULT IS DARK NOW)
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

// Base is Dark. Check if user preferred light previously.
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
}

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    if (body.classList.contains('light-mode')) {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

// 4. Cart Sidebar
const openCartBtn = document.getElementById('openCart');
const closeCartBtn = document.getElementById('closeCart');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');

function toggleCart() {
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('open');
}

openCartBtn.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

// 5. Scroll to Top
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 6. Intersection Observer for Scroll Animations
const revealElements = document.querySelectorAll('.reveal');
const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('active');
        observer.unobserve(entry.target); 
    });
}, revealOptions);

revealElements.forEach(el => revealOnScroll.observe(el));

// 7. Navbar Shadow Control
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = body.classList.contains('light-mode') ? '0 5px 20px rgba(0,0,0,0.1)' : '0 5px 20px rgba(0,0,0,0.8)';
    } else {
        navbar.style.boxShadow = body.classList.contains('light-mode') ? '0 2px 10px rgba(0,0,0,0.05)' : '0 2px 10px rgba(0,0,0,0.5)';
    }
});

// 8. Prevent Form Default Reload
document.getElementById('feedbackForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = currentLang === 'en' ? 'Thank you for your feedback!' : 'ඔබගේ අදහස් වලට ස්තූතියි!';
    alert(msg);
    e.target.reset();
});
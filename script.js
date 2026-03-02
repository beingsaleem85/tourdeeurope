document.addEventListener('DOMContentLoaded', () => {
    // 3D Preloader Logic
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 600);
            }, 600); // 600ms grace time to admire the preloader
        });
    }

    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle');
    const html = document.documentElement;
    const icon = themeBtn.querySelector('i');

    themeBtn.addEventListener('click', () => {
        if (html.getAttribute('data-theme') === 'dark') {
            html.removeAttribute('data-theme');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            html.setAttribute('data-theme', 'dark');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Check saved theme (Default is Dark now)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        html.removeAttribute('data-theme');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        html.setAttribute('data-theme', 'dark');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    // Language Dropdown
    const langBtn = document.getElementById('lang-btn');
    const langDropdown = document.querySelector('.lang-dropdown');

    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        if (langDropdown.classList.contains('show')) {
            langDropdown.classList.remove('show');
        }
    });

    // Language Translation Logic
    const langItems = document.querySelectorAll('.lang-dropdown li');
    const currentLangText = document.getElementById('current-lang');

    // Default language is English
    let currentLang = localStorage.getItem('lang') || 'en';

    function applyTranslations(lang) {
        if (!translations[lang]) return;

        // Update document direction and font
        if (lang === 'ur' || lang === 'ar' || lang === 'fa') {
            html.setAttribute('dir', 'rtl');
            if (lang === 'ur') {
                document.body.style.fontFamily = "'Jameel Noori Nastaleeq', 'Nafees Web Naskh', 'Outfit', sans-serif";
            } else {
                document.body.style.fontFamily = "'Outfit', sans-serif";
            }
        } else {
            html.setAttribute('dir', 'ltr');
            document.body.style.fontFamily = "'Outfit', sans-serif";
        }

        // Update basic text elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('placeholder', translations[lang][key]);
            }
        });

        // Update custom tooltips
        document.querySelectorAll('[data-i18n-tooltip]').forEach(el => {
            const key = el.getAttribute('data-i18n-tooltip');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('data-tooltip', translations[lang][key]);
            }
        });

        // Update UI language switch button
        currentLangText.textContent = lang.toUpperCase();
        html.setAttribute('lang', lang);
    }

    // Language search functionality
    const langSearch = document.getElementById('lang-search');
    const langWrappers = document.querySelectorAll('.lang-dropdown li[data-lang]');

    langSearch.addEventListener('click', (e) => {
        e.stopPropagation(); // keep dropdown open when clicking input
    });

    langSearch.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        langWrappers.forEach(li => {
            const text = li.textContent.toLowerCase();
            if (text.includes(term)) {
                li.style.display = 'block';
            } else {
                li.style.display = 'none';
            }
        });
    });

    langItems.forEach(item => {
        if (item.classList.contains('lang-search-wrapper')) return;

        item.addEventListener('click', () => {
            const selectedLang = item.getAttribute('data-lang');
            currentLang = selectedLang;
            localStorage.setItem('lang', selectedLang);
            applyTranslations(selectedLang);
            langDropdown.classList.remove('show');
            // reset search
            langSearch.value = '';
            langWrappers.forEach(li => li.style.display = 'block');
        });
    });

    // We wait a tiny bit to make sure translations file is fully loaded
    setTimeout(() => {
        if (typeof translations !== 'undefined') {
            applyTranslations(currentLang);
        }
    }, 100);



    // Hero Text Letter-by-Letter Reveal sync with Plane
    setTimeout(() => {
        const titleEl = document.querySelector('.hero h1');
        const subtitleEl = document.querySelector('.hero p');

        if (titleEl && subtitleEl) {
            // Function to split text into spans preserving spaces
            const splitText = (el) => {
                const text = el.textContent;
                el.innerHTML = '';
                for (let i = 0; i < text.length; i++) {
                    const char = text[i];
                    const span = document.createElement('span');
                    span.textContent = char === ' ' ? '\u00A0' : char; // Keep space widths
                    span.classList.add('reveal-char');
                    // Add staggered animation delay matching the flight path
                    span.style.animationDelay = `${(i * 0.08) + 2.5}s`; // start at 2.5s and trail right alongside plane
                    el.appendChild(span);
                }
            };

            // Re-apply split after translations complete
            setTimeout(() => {
                splitText(titleEl);
                splitText(subtitleEl);

                // Add a class to unhide the CTA button simultaneously
                document.querySelector('.main-cta').classList.add('cta-visible');
            }, 600); // Wait for potential translation changes
        }
    }, 100);
});

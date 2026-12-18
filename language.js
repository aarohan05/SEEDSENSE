document.addEventListener('DOMContentLoaded', () => {
    const languageSelector = document.getElementById('language-switcher');

    const setLanguage = (lang) => {
        // Find all elements with the data-translate attribute
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            if (translations[lang] && translations[lang][key]) {
                // Check if the element is an input to set placeholder
                if (element.tagName === 'INPUT' && element.placeholder) {
                    element.placeholder = translations[lang][key];
                } else {
                    // For other elements, set innerHTML to support <br> tags
                    element.innerHTML = translations[lang][key];
                }
            }
        });
        
        // Update the title of the page
        const pageTitleKey = document.body.getAttribute('data-page-title-key');
        if (pageTitleKey && translations[lang] && translations[lang][pageTitleKey]) {
            document.title = translations[lang][pageTitleKey];
        }

        // Save the selected language to localStorage
        localStorage.setItem('selectedLanguage', lang);
        languageSelector.value = lang;
    };

    languageSelector.addEventListener('change', (event) => {
        setLanguage(event.target.value);
        // We reload the recommendations page to apply dynamic content translations
        if (window.location.pathname.includes('recommendations.html')) {
            window.location.reload();
        }
    });

    // On page load, apply the saved language or default to English
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setLanguage(savedLanguage);
});
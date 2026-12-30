/* =========================================
   CYBERLAB - JAVASCRIPT PRINCIPAL
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================
    // SISTEMA DE TEMAS
    // ==========================

    const html = document.documentElement;
    const STORAGE_KEY = 'cyberlab-theme';

    /**
     * Aplica un tema y guarda la preferencia.
     */
    function setTheme(theme){
        if(!['dark', 'light'].includes(theme)){
            return;
        }
        html.setAttribute('data-theme', theme);

        try{
            localStorage.setItem(STORAGE_KEY, theme);
        } catch(error) {
            console.warn('No se pudo guardar el tema:', error);
        }

        // Actualizar los controles del tema, cuando existan.
        document.querySelectorAll('[data-theme-option]').forEach(option => {
            option.setAttribute(
                'aria-pressed',
                option.dataset.themeOption === theme ? 'true' : 'false'
            );
        });
    }

    /**
     * Alterna entre tema claro y oscuro
     */
    function toggleTheme() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    }

    // ==========================
    // RECUPERAR TEMA GUARDADO
    // ==========================
    let savedTheme = 'dark';
    try{
        const storedTheme = localStorage.getItem(STORAGE_KEY);
        if(['dark', 'light'].includes(storedTheme)){
            savedTheme = storedTheme;
        }
    } catch(error){
        console.warn('No se pudo recuperar el tema:', error);
    }
    setTheme(savedTheme);

    // ==========================
    // EVENTOS DE CAMBIO DE TEMA
    // ==========================
    document.addEventListener('click', event => {
        const toggleButton = event.target.closest('[data-theme-toggle]');
        if(toggleButton){
            toggleTheme();
            return;
        }
        const themeOption = event.target.closest('[data-theme-option]');
        if(themeOption){
            setTheme(themeOption.dataset.themeOption);
        }
    });

    // ========================================
    // FUNCIONES DISPONIBLES GLOBALMENTE
    // ========================================
    window.CyberLab = {
        setTheme,
        toggleTheme
    };
    console.log('CyberLab: JavaScript inicializado correctamente.');
});
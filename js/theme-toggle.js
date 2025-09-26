/**
 * Theme Toggle Functionality
 * Manejo del modo oscuro/claro con soporte para preferencias del sistema
 * y almacenamiento local seguro
 * 
 * @author Jesús Fuentes Vicente
 */

// Ejecutar cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeToggle?.querySelector('.icon');
    const text = themeToggle?.querySelector('.text');
    
    // Verificar que los elementos existan
    if (!themeToggle || !icon || !text) {
        console.warn('Elementos del theme toggle no encontrados');
        return;
    }
    
    // Funciones para manejo seguro de localStorage
    function getStoredTheme() {
        try {
            return localStorage.getItem('theme') || 'light';
        } catch (e) {
            console.warn('localStorage no disponible:', e);
            return 'light';
        }
    }
    
    function setStoredTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
        } catch (e) {
            console.warn('No se pudo guardar el tema:', e);
        }
    }
    
    // Función para aplicar tema
    function setTheme(theme) {
        if (theme === 'dark') {
            body.setAttribute('data-theme', 'dark');
            icon.textContent = '☀️';
            text.textContent = 'Modo Claro';
            themeToggle.setAttribute('aria-label', 'Cambiar a modo claro');
        } else {
            body.removeAttribute('data-theme');
            icon.textContent = '🌙';
            text.textContent = 'Modo Oscuro';
            themeToggle.setAttribute('aria-label', 'Cambiar a modo oscuro');
        }
        setStoredTheme(theme);
    }
    
    // Cargar tema guardado o usar modo claro por defecto
    const savedTheme = getStoredTheme();
    setTheme(savedTheme);
    
    // Event listener para el botón toggle
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
    
    // Soporte para navegación con teclado (accesibilidad)
    themeToggle.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            themeToggle.click();
        }
    });
    
    // Detectar preferencia del sistema operativo
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Solo aplicar preferencia del sistema si no hay tema guardado
    if (!getStoredTheme() || getStoredTheme() === 'light') {
        setTheme(prefersDark.matches ? 'dark' : 'light');
    }
    
    // Escuchar cambios en la preferencia del sistema
    prefersDark.addEventListener('change', function(e) {
        const storedTheme = getStoredTheme();
        if (!storedTheme || storedTheme === 'light') {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
});
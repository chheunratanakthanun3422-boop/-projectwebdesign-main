const themeToggle = document.querySelector('.theme-toggle');
const DARK_KEY = 'theme';

function applyTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    if (themeToggle) {
        const img = themeToggle.querySelector('img');
        if (img) img.src = isDark ? 'summer.png' : 'themes.png';
        themeToggle.setAttribute('aria-pressed', String(isDark));
    }
}

if (localStorage.getItem(DARK_KEY) === 'dark') {
    applyTheme(true);
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark');
        applyTheme(isDark);
        localStorage.setItem(DARK_KEY, isDark ? 'dark' : 'light');
    });
}

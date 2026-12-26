/*
 * Theme switch: light / dark with localStorage persistence.
 * Defaults to dark; the initial theme is set before CSS loads (inline script
 * in head.ejs) to avoid a flash of the wrong colors.
 */
(function () {
    var button = document.getElementById('theme-toggle');
    if (!button) return;

    function apply(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        var label = theme === 'dark' ? '切换为浅色主题' : '切换为深色主题';
        button.setAttribute('aria-label', label);
        button.setAttribute('title', label);
    }

    apply(document.documentElement.getAttribute('data-theme') || 'dark');

    button.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try {
            localStorage.setItem('theme.v2', next);
        } catch (e) {
            // private mode / disabled storage: theme still applies for this page
        }
        apply(next);
    });
})();
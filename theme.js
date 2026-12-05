(() => {
 const button = document.querySelector('.theme');
 let mode = 'light';
 try { mode = localStorage.getItem('bunbun-site-theme') || 'light'; } catch (_) {}
 function apply() { document.documentElement.dataset.theme = mode; button.textContent = mode === 'dark' ? '☀' : '☾'; button.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); button.setAttribute('aria-pressed', String(mode === 'dark')); }
 apply();
 button.addEventListener('click', () => { mode = mode === 'dark' ? 'light' : 'dark'; apply(); try { localStorage.setItem('bunbun-site-theme', mode); } catch (_) {} });
})();

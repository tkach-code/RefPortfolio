const app = document.querySelector('#app');

const routes = [
    { key: '1', path: '/', template: 'home' },
    { key: '2', path: '/about', template: 'about' },
    { key: '3', path: '/contact', template: 'contact' }
];

function findRoute(path) {
    return routes.find(route => route.path === path);
}

function render() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const route = findRoute(path);
    const template = document.getElementById(route ? route.template : 'not-found');

    app.replaceChildren(template.content.cloneNode(true));
    document.title = `${app.querySelector('h1').textContent} | My Portfolio`;

    document.querySelectorAll('nav a[data-link]').forEach(link => {
        if (link.pathname === path) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });
}

function navigate(path) {
    if (path !== location.pathname) history.pushState(null, '', path);
    render();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
}

document.addEventListener('click', event => {
    const link = event.target.closest('a[data-link]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        (link.target && link.target !== '_self') || link.hasAttribute('download') ||
        link.origin !== location.origin || link.hash || link.search) return;

    event.preventDefault();
    navigate(link.pathname);
});

document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    const target = event.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
    }

    const route = routes.find(item => item.key === event.key);
    if (!route) return;

    event.preventDefault();
    navigate(route.path);
});

window.addEventListener('popstate', render);
render();

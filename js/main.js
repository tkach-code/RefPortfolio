const app = document.querySelector('#app');

const routes = [
    { key: '1', path: '/', template: 'home' },
    { key: '2', path: '/demo', template: 'demo' },
    { key: '3', path: '/about', template: 'about' },
    { key: '4', path: '/contact', template: 'contact' }
];

const projects = [
    {
        id: 'mfrtributepage',
        name: 'MFR Tribute Page',
        url: 'https://github.com/tkach-code/MFR-Tribute-Page',
        image: 'img/proj/mfrtributepage.png',
        imageAlt: 'Tribute page for Dennis Ritchie'
    },
    {
        id: 'refcodeformsexample',
        name: 'Forms Example',
        url: 'https://tkach-code.github.io/RefCodeFormsExample',
        image: 'img/proj/refcodeformsexample.png',
        imageAlt: 'Forms example'
    },
    {
        id: 'refplatform',
        name: 'Ref Platform',
        url: 'https://github.com/tkach-code/RefPlatform',
        image: 'img/proj/refplatform.png',
        imageAlt: 'AWS Kubernetes platform'
    },
];

const demos = [
    {
        id: 'receiptkit',
        name: 'Receipt Kit',
        title: 'Receipt Kit demo application',
        description: 'Take unstructured input data, extract useful information from images, analyze it, make it searchable, and then use AI for reasoning over that data.',
        code: 'https://github.com/tkach-code/ReceiptKit',
        live: 'https://youtu.be/0bWaCTP6mGo',
        image: 'img/demo/receiptkit.png',
        imageAlt: 'ReceiptKit demo application'
    },
    {
        id: 'customerssearch',
        name: 'Customers Search',
        title: 'Customers search demo application',
        description: 'From Slow Search to Scalable Search: What 9 Versions Taught Me.',
        code: 'https://github.com/tkach-code/CustomersSearch',
        live: 'https://youtu.be/wjQIiZQoyYU',
        image: 'img/demo/customerssearch.png',
        imageAlt: 'Customers search demo application'
    },
    {
        id: 'certificateauthentication',
        name: 'Certificate Authentication',
        title: 'Certificate authentication demo application',
        description: 'I always wondered how certificate authentication works, so I built a full demo to understand it end to end.',
        code: 'https://github.com/tkach-code/CertificateAuthenticationDemo',
        live: 'https://youtu.be/WWGuufumk0U',
        image: 'img/demo/certificateauthentication.png',
        imageAlt: 'Certificate authentication application'
    },    
];

function findRoute(path) {
    return routes.find(route => route.path === path);
}

function renderProjects() {
    const gallery = app.querySelector('.gallery');
    const tile = document.getElementById('project-tile');
    if (!gallery || !tile) return;

    const fragment = document.createDocumentFragment();
    projects.forEach(project => {
        const node = tile.content.cloneNode(true);
        const article = node.querySelector('.project');
        const link = node.querySelector('h2 a');
        const preview = node.querySelector('.preview');

        article.id = project.id;
        link.href = project.url;
        node.querySelector('.name').textContent = project.name;
        preview.src = project.image;
        preview.alt = project.imageAlt;
        fragment.append(node);
    });
    gallery.replaceChildren(fragment);
}

function renderDemos() {
    const gallery = app.querySelector('.gallery');
    const tile = document.getElementById('demo-tile');
    if (!gallery || !tile) return;

    const fragment = document.createDocumentFragment();
    demos.forEach(demo => {
        const node = tile.content.cloneNode(true);
        const article = node.querySelector('.project');
        const preview = node.querySelector('.preview');
        const code = node.querySelector('.code');
        const live = node.querySelector('.live');

        article.id = demo.id;
        node.querySelector('.name').textContent = demo.name;
        node.querySelector('.description').textContent = demo.description;
        preview.src = demo.image;
        preview.alt = demo.imageAlt;
        code.href = demo.code;
        if (demo.live) {
            live.href = demo.live;
        } else {
            live.remove();
        }
        fragment.append(node);
    });
    gallery.replaceChildren(fragment);
}

function render() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const route = findRoute(path);
    const template = document.getElementById(route ? route.template : 'not-found');

    app.replaceChildren(template.content.cloneNode(true));
    if (route && route.template === 'home') renderProjects();
    if (route && route.template === 'demo') renderDemos();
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

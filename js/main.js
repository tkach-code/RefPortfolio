const app = document.querySelector('#app');

const routes = [
    { key: '1', path: '/', template: 'home' },
    { key: '2', path: '/demo', template: 'demo' },
    { key: '3', path: '/about', template: 'about' },
    { key: '4', path: '/history', template: 'history' },
    { key: '5', path: '/contact', template: 'contact' }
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

const assignments = [
    {
        id: 9,
        order: 1,
        title: 'Staff Software Engineer',
        company: 'Wizeline',
        period: '2024 - Now',
        description: 'Working on a strategic engagement with ClearBank in a regulated financial-services environment. My work focuses on distributed backend systems, customer data, reporting, reliability, and production engineering.',
    },
    {
        id: 8,
        order: 2,
        title: 'Full Stack Engineer',
        company: 'Salut',
        period: '2021 - 2024',
        description: 'Designed and owned backend solutions for a healthcare and lifestyle platform serving hundreds of thousands of mobile and web users. Worked alongside two architects on backend infrastructure and communication architecture, with end-to-end ownership from design through production support.',
    },
    {
        id: 7,
        order: 3,
        title: 'Senior Software Engineer',
        company: 'Vilmate',
        period: '2019 - 2021',
        description: 'Project lifecycle support and people management. Application design/implementation and mobile/services integration developer, legacy code support.',
    },
    {
        id: 6,
        order: 4,
        title: 'Lead Software Engineer',
        company: 'Epam',
        period: '2018 - 2019',
        description: 'I have developed an integration link between Hybris Product Management Service and Sitecore content database using EPAM Hybris Sitecore Connector. I was responsible for data models integration, communication channels, and data storage.',
    },
    {
        id: 5,
        order: 5,
        title: 'Software Developer',
        company: 'Cloud Retail Systems',
        period: '2017 - 2018',
        description: 'I was responsible for finance API and UI implementation according to software requirements.',
    },
    {
        id: 4,
        order: 6,
        title: 'Software Developer',
        company: 'WinKAS',
        period: '2012 - 2017',
        description: 'I was responsible for complete API and Web system design and implementation and for mobile application development using cross-platform mobile tools.',
    },
    {
        id: 3,
        order: 7,
        title: 'Software Developer',
        company: 'Ciklum',
        period: '2006 - 2012',
        description: 'High-performance WCF service crated as an integration link for 3rd party web services and socket services. I was responsible for developing web service facade and few integration adaptors.',
    },
    {
        id: 2,
        order: 8,
        title: 'Software Developer',
        company: 'Argus',
        period: '2005 - 2006',
        description: 'I was responsible for Delphi components development and MS SQL database stored procedures development.',
    },
    {
        id: 1,
        order: 9,
        title: 'Junior Software Developer',
        company: 'UkrSotsBank',
        period: '2003 - 2005',
        description: 'I was working in the software development team focused on the application development for automation of different kinds of usual banks operations.',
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

function renderHistory() {
    const gallery = app.querySelector('.gallery');
    const tile = document.getElementById('history-tile');
    if (!gallery || !tile) return;

    const fragment = document.createDocumentFragment();
    [...assignments]
        .sort((a, b) => a.order - b.order)
        .forEach(assignment => {
            const node = tile.content.cloneNode(true);
            const article = node.querySelector('.project');

            article.id = assignment.id;
            node.querySelector('.name').textContent = assignment.title;
            node.querySelector('.company').textContent = assignment.company;
            node.querySelector('.period').textContent = assignment.period;
            node.querySelector('.description').textContent = assignment.description;
            fragment.append(node);
        });
    gallery.replaceChildren(fragment);
}

function render() {
    const path = location.hash.slice(1).replace(/\/+$/, '') || '/';
    const route = findRoute(path);
    const template = document.getElementById(route ? route.template : 'not-found');

    app.replaceChildren(template.content.cloneNode(true));
    if (route && route.template === 'home') renderProjects();
    if (route && route.template === 'demo') renderDemos();
    if (route && route.template === 'history') renderHistory();
    document.title = `${app.querySelector('h1').textContent} | My Portfolio`;

    document.querySelectorAll('nav a[data-link]').forEach(link => {
        if (link.hash === `#${path}`) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });
}

function navigate(path) {
    if (`#${path}` !== location.hash) history.pushState(null, '', `#${path}`);
    render();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
}

document.addEventListener('click', event => {
    const link = event.target.closest('a[data-link]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        (link.target && link.target !== '_self') || link.hasAttribute('download') ||
        link.origin !== location.origin || link.pathname !== location.pathname ||
        link.search !== location.search || !link.hash.startsWith('#/')) return;

    event.preventDefault();
    navigate(link.hash.slice(1));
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

window.addEventListener('hashchange', render);
render();

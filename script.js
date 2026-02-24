const alpacasContainer = document.querySelector('.alpacas');
const field = document.querySelector('.field');
const homeButton = document.querySelector('.home-button');
const cloudsContainer = document.querySelector('.clouds');
const numAlpacas = 45;
const numPlants = 80;

const plants = ['🌾', '🌿', '🌱', '🌼', '🌻', '🪨', '🍄'];
const alpacaVariants = ['🦙', '🦙', '🦙', '🦙', '🦙', '🦙', '🐑', '🦙', '🦙', '🦙'];

function getApexHost(hostname) {
    if (!hostname || hostname === 'localhost') {
        return hostname;
    }

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) || hostname.includes(':')) {
        return hostname;
    }

    const parts = hostname.split('.');
    if (parts.length <= 2) {
        return hostname;
    }

    const commonSecondLevelDomains = new Set(['co', 'com', 'org', 'net', 'gov', 'edu', 'ac']);
    const tld = parts[parts.length - 1];
    const sld = parts[parts.length - 2];
    const useThreeParts = tld.length === 2 && commonSecondLevelDomains.has(sld) && parts.length >= 3;

    return parts.slice(useThreeParts ? -3 : -2).join('.');
}

function getApexHomeUrl() {
    const apexHost = getApexHost(window.location.hostname);
    if (!apexHost) {
        return '/';
    }

    const port = window.location.port ? `:${window.location.port}` : '';
    return `${window.location.protocol}//${apexHost}${port}/`;
}

if (homeButton) {
    homeButton.href = getApexHomeUrl();
    homeButton.addEventListener('click', (event) => {
        event.preventDefault();
        window.location.assign(getApexHomeUrl());
    });
}

if (cloudsContainer) {
    const numClouds = Math.floor(Math.random() * 5) + 4;
    for (let i = 0; i < numClouds; i++) {
        const cloud = document.createElement('div');
        cloud.classList.add('cloud');
        cloud.style.top = `${Math.random() * 28 + 2}%`;
        cloud.style.left = `${Math.random() * 100}%`;
        cloud.style.width = `${Math.random() * 80 + 80}px`;
        cloud.style.height = `${Math.random() * 16 + 24}px`;
        cloud.style.animationDuration = `${Math.random() * 30 + 30}s`;
        cloud.style.animationDelay = `${Math.random() * -60}s`;
        cloudsContainer.appendChild(cloud);
    }
}

for (let i = 0; i < numPlants; i++) {
    const plant = document.createElement('div');
    plant.classList.add('plant');
    plant.innerText = plants[Math.floor(Math.random() * plants.length)];
    plant.style.left = `${Math.random() * 100}%`;
    plant.style.bottom = `${Math.random() * 60}%`;
    plant.style.fontSize = `${Math.random() * 1.5 + 0.8}rem`;
    plant.style.zIndex = Math.floor(Math.random() * 10);
    field.appendChild(plant);
}

for (let i = 0; i < numAlpacas; i++) {
    const alpaca = document.createElement('div');
    alpaca.classList.add('alpaca');

    const left = Math.random() * 95;
    alpaca.style.left = `${left}%`;

    const bottom = Math.random() * 55;
    alpaca.style.bottom = `${bottom}%`;
    alpaca.style.zIndex = Math.floor(100 - bottom);

    const container = document.createElement('span');
    container.classList.add('alpaca-container');

    const isFlipped = Math.random() > 0.5;
    if (isFlipped) {
        container.style.transform = 'scaleX(-1)';
    }

    const perspectiveScale = 1 - (bottom / 100);
    alpaca.style.transform = `scale(${perspectiveScale})`;

    const walkDelay = Math.random() * -20;
    const walkDuration = Math.random() * 15 + 20;

    alpaca.style.animationDelay = `${walkDelay}s`;
    alpaca.style.animationDuration = `${walkDuration}s`;

    const inner = document.createElement('span');
    inner.innerText = alpacaVariants[Math.floor(Math.random() * alpacaVariants.length)];
    inner.classList.add('alpaca-inner');

    inner.style.animationDelay = `${Math.random() * -10}s`;
    inner.style.animationDuration = `${Math.random() * 2 + 3}s`;

    container.appendChild(inner);

    if (Math.random() > 0.6) {
        const sweat = document.createElement('span');
        sweat.innerText = '💦';
        sweat.classList.add('sweat');
        sweat.style.animationDelay = `${Math.random() * -3}s`;
        container.appendChild(sweat);
    }

    alpaca.appendChild(container);
    alpacasContainer.appendChild(alpaca);
}

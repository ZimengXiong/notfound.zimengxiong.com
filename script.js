const alpacasContainer = document.querySelector('.alpacas');
const field = document.querySelector('.field');
const numAlpacas = 45;
const numPlants = 80;

const plants = ['🌾', '🌿', '🌱', '🌼', '🌻', '🪨', '🍄'];
const alpacaVariants = ['🦙', '🦙', '🦙', '🦙', '🦙', '🦙', '🐑', '🦙', '🦙', '🦙'];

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

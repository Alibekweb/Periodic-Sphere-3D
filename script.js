const table = [
    "H", "Hydrogen", "1", 1, 1,
    "He", "Helium", "2", 18, 1,
    "Li", "Lithium", "3", 1, 2,
    "Be", "Beryllium", "4", 2, 2,
    "B", "Boron", "5", 13, 2,
    "C", "Carbon", "6", 14, 2,
    "N", "Nitrogen", "7", 15, 2,
    "O", "Oxygen", "8", 16, 2,
    "F", "Fluorine", "9", 17, 2,
    "Ne", "Neon", "10", 18, 2
    // Davomini o'zingiz massivga qo'shishingiz mumkin...
];

const sphere = document.getElementById('sphere');

// Elementlarni yaratish
for (let i = 0; i < table.length; i += 5) {
    const el = document.createElement('div');
    el.className = 'element';
    el.innerHTML = `
        <span class="number">${table[i+2]}</span>
        <span class="symbol">${table[i]}</span>
        <small>${table[i+1]}</small>
    `;
    sphere.appendChild(el);
}

const elements = document.querySelectorAll('.element');

function transform(type) {
    const l = elements.length;
    
    elements.forEach((el, i) => {
        let transformStr = "";

        if (type === 'sphere') {
            const phi = Math.acos(-1 + (2 * i) / l);
            const theta = Math.sqrt(l * Math.PI) * phi;
            transformStr = `rotateY(${theta}rad) rotateX(${phi}rad) translateZ(400px)`;
        } 
        else if (type === 'helix') {
            const y = -(i * 15) + 150;
            transformStr = `rotateY(${i * 0.5}rad) translateY(${y}px) translateZ(400px)`;
        }
        else if (type === 'grid') {
            const x = ((i % 5) * 120) - 240;
            const y = (Math.floor(i / 5) * 140) - 140;
            transformStr = `translate3d(${x}px, ${y}px, 0px)`;
        }

        el.style.transform = transformStr;
    });
}

// Sichqoncha bilan aylantirish
let rotationY = 0;
document.addEventListener('mousemove', (e) => {
    rotationY = (e.clientX / window.innerWidth - 0.5) * 90;
    sphere.style.transform = `rotateY(${rotationY}deg)`;
});

// Dastlabki holat
setTimeout(() => transform('sphere'), 100);
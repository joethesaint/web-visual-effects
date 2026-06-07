const canvas = document.getElementById('circleCanvas');
const ctx = canvas.getContext('2d');

const width = canvas.width;
const height = canvas.height;

const centerX = width / 2;
const centerY = height / 2;
const mainRadius = 180;

const glowColor = '#00ffff';
const accentColor = '#ff00ff';
const backgroundColor = '#0a001f';

let angle = 0;

// --- Starfield ---
const stars = [];
for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5,
        alpha: Math.random()
    });
}

// --- Orbiting Particles ---
const particles = [];
for (let i = 0; i < 50; i++) {
    particles.push({
        radius: Math.random() * mainRadius * 0.8 + mainRadius * 0.2,
        angle: Math.random() * Math.PI * 2,
        speed: (Math.random() - 0.5) * 0.02,
        size: Math.random() * 2 + 1
    });
}

function draw() {
    // --- Background ---
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, width, height);

    // Draw stars
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.fill();
    });

    // --- Set Glow Effect ---
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 15;

    // --- Concentric Circles ---
    for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, mainRadius * (i / 4), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 255, 255, ${0.5 - i * 0.1})`;
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    
    // --- Inscribed Hexagram ---
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        const x = centerX + mainRadius * Math.cos((Math.PI / 3) * i);
        const y = centerY + mainRadius * Math.sin((Math.PI / 3) * i);
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(0, 255, 255, 0.3)`;
    ctx.stroke();
    
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        const x = centerX + mainRadius * Math.cos((Math.PI / 3) * i + Math.PI);
        const y = centerY + mainRadius * Math.sin((Math.PI / 3) * i + Math.PI);
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.closePath();
    ctx.stroke();


    // --- Scanning Diameter Line ---
    const x1 = centerX + mainRadius * Math.cos(angle);
    const y1 = centerY + mainRadius * Math.sin(angle);
    const x2 = centerX - mainRadius * Math.cos(angle);
    const y2 = centerY - mainRadius * Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = glowColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    // --- Center Point ---
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
    ctx.fillStyle = glowColor;
    ctx.shadowColor = accentColor;
    ctx.shadowBlur = 20;
    ctx.fill();
    ctx.shadowColor = glowColor; // Reset shadow color
    ctx.shadowBlur = 15;


    // --- Orbiting Particles ---
    particles.forEach(p => {
        p.angle += p.speed;
        const px = centerX + p.radius * Math.cos(p.angle);
        const py = centerY + p.radius * Math.sin(p.angle);
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, 0.8)`;
        ctx.fill();
    });
}

function animate() {
    angle += 0.005; // Slower rotation
    draw();
    requestAnimationFrame(animate);
}

animate();
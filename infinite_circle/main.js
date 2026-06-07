const canvas = document.getElementById('simulationCanvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

const glowColor = '#00ffff';
const trailColor = 'rgba(10, 0, 31, 0.2)'; // For motion trail effect

let particles = [];
const particleCount = 120;
const connectDistance = 100;

// --- Starfield ---
const stars = [];
for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2,
        alpha: Math.random() * 0.5 + 0.2 // Fainter stars
    });
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.radius = Math.random() * 2 + 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = glowColor;
        ctx.fill();
    }
}

function init() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < connectDistance) {
                ctx.beginPath();
                const opacity = 1 - distance / connectDistance;
                ctx.strokeStyle = `rgba(0, 255, 255, ${opacity})`;
                ctx.lineWidth = 1;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    // --- Background & Trails ---
    ctx.fillStyle = trailColor;
    ctx.fillRect(0, 0, width, height);
    
    // --- Set Glow Effect ---
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 10;

    // --- Draw Stars (drawn every frame under the trails) ---
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.fill();
    });


    // --- Update and Draw Particles ---
    particles.forEach(p => {
        p.update();
        p.draw();
    });

    // --- Connect Particles ---
    connectParticles();
    
    // Reset shadow blur for elements that shouldn't glow (like stars in the next frame)
    ctx.shadowBlur = 0;

    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    // Re-initialize stars and particles on resize
    stars.length = 0;
    for (let i = 0; i < 200; i++) {
        stars.push({ x: Math.random() * width, y: Math.random() * height, radius: Math.random() * 1.2, alpha: Math.random() * 0.5 + 0.2 });
    }
    init();
});

init();
animate();
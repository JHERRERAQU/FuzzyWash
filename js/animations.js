/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * ANIMACIONES DE LA LAVADORA
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Maneja las animaciones visuales del ciclo de lavado,
 * incluyendo el tambor giratorio, burbujas de agua y efectos de progreso.
 */

class WashingAnimation {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.isRunning = false;
        this.currentPhase = 'idle';
        this.progress = 0;
        this.animationFrame = null;
        this.bubbles = [];
        this.drumAngle = 0;
        this.clothes = [];

        this.phases = [
            { name: 'Llenado', icon: '💧', duration: 10 },
            { name: 'Lavado', icon: '🌀', duration: 50 },
            { name: 'Enjuague', icon: '💦', duration: 25 },
            { name: 'Centrifugado', icon: '🔄', duration: 15 }
        ];

        this.init();
    }

    init() {
        if (!this.container) return;

        this.container.innerHTML = `
            <div class="washer-machine">
                <div class="washer-body">
                    <div class="washer-panel">
                        <div class="led-display">
                            <span class="led-time">--:--</span>
                            <span class="led-phase">LISTO</span>
                        </div>
                        <div class="phase-indicators">
                            ${this.phases.map(p => `
                                <div class="phase-indicator" data-phase="${p.name.toLowerCase()}">
                                    <span class="phase-icon">${p.icon}</span>
                                    <span class="phase-name">${p.name}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="washer-door">
                        <div class="door-frame">
                            <div class="door-glass">
                                <div class="drum-container">
                                    <canvas id="drum-canvas" width="200" height="200"></canvas>
                                </div>
                                <div class="water-level"></div>
                                <div class="bubbles-container" id="bubbles"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="washer-base"></div>
            </div>
            <div class="cycle-progress">
                <div class="progress-bar">
                    <div class="progress-fill"></div>
                </div>
                <div class="progress-info">
                    <span class="progress-percent">0%</span>
                    <span class="progress-remaining">Tiempo restante: --</span>
                </div>
            </div>
        `;

        this.canvas = document.getElementById('drum-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.generateClothes();
    }

    generateClothes() {
        const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95afc0', '#eb4d4b', '#686de0'];
        this.clothes = [];

        for (let i = 0; i < 6; i++) {
            this.clothes.push({
                angle: (i / 6) * Math.PI * 2,
                radius: 50 + Math.random() * 20,
                size: 15 + Math.random() * 10,
                color: colors[i % colors.length],
                offsetAngle: Math.random() * 0.5
            });
        }
    }

    drawDrum(speed = 0) {
        const ctx = this.ctx;
        const centerX = 100;
        const centerY = 100;
        const radius = 85;

        ctx.clearRect(0, 0, 200, 200);

        // Fondo del tambor
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        gradient.addColorStop(0, 'rgba(30, 40, 60, 0.9)');
        gradient.addColorStop(1, 'rgba(20, 30, 50, 0.95)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Agujeros del tambor
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(this.drumAngle);

        for (let ring = 1; ring <= 3; ring++) {
            const holes = 8 + ring * 4;
            const ringRadius = ring * 25;

            for (let i = 0; i < holes; i++) {
                const angle = (i / holes) * Math.PI * 2;
                const x = Math.cos(angle) * ringRadius;
                const y = Math.sin(angle) * ringRadius;

                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
                ctx.fill();
            }
        }

        // Dibujar ropa
        for (const cloth of this.clothes) {
            const angle = cloth.angle + cloth.offsetAngle * Math.sin(this.drumAngle * 2);
            const x = Math.cos(angle) * cloth.radius;
            const y = Math.sin(angle) * cloth.radius;

            ctx.beginPath();
            ctx.arc(x, y, cloth.size, 0, Math.PI * 2);
            ctx.fillStyle = cloth.color;
            ctx.fill();

            // Sombra
            ctx.beginPath();
            ctx.arc(x + 2, y + 2, cloth.size, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            ctx.fill();
        }

        ctx.restore();

        // Eje central
        ctx.beginPath();
        ctx.arc(centerX, centerY, 12, 0, Math.PI * 2);
        ctx.fillStyle = '#4a5568';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#2d3748';
        ctx.fill();
    }

    createBubble() {
        const bubblesContainer = document.getElementById('bubbles');
        if (!bubblesContainer) return;

        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.animationDuration = (2 + Math.random() * 3) + 's';
        bubble.style.width = bubble.style.height = (5 + Math.random() * 15) + 'px';

        bubblesContainer.appendChild(bubble);

        setTimeout(() => bubble.remove(), 5000);
    }

    updateDisplay(time, phase, intensity) {
        const ledTime = this.container.querySelector('.led-time');
        const ledPhase = this.container.querySelector('.led-phase');

        if (ledTime) ledTime.textContent = time;
        if (ledPhase) ledPhase.textContent = phase;

        // Actualizar indicadores de fase
        const indicators = this.container.querySelectorAll('.phase-indicator');
        indicators.forEach(ind => {
            ind.classList.remove('active', 'completed');
        });

        const currentIndex = this.phases.findIndex(p => p.name === phase);
        indicators.forEach((ind, i) => {
            if (i < currentIndex) ind.classList.add('completed');
            if (i === currentIndex) ind.classList.add('active');
        });
    }

    updateProgress(percent, remaining) {
        const fill = this.container.querySelector('.progress-fill');
        const percentText = this.container.querySelector('.progress-percent');
        const remainingText = this.container.querySelector('.progress-remaining');

        if (fill) fill.style.width = percent + '%';
        if (percentText) percentText.textContent = Math.round(percent) + '%';
        if (remainingText) remainingText.textContent = `Tiempo restante: ${remaining}`;
    }

    startCycle(duration, intensity) {
        if (this.isRunning) return;

        this.isRunning = true;
        this.progress = 0;

        const totalMs = duration * 1000; // Simular: 1 segundo real = 1 minuto simulado
        const startTime = Date.now();
        const baseSpeed = 0.02;
        const intensityFactor = intensity / 50;

        // Configurar nivel de agua
        const waterLevel = this.container.querySelector('.water-level');
        if (waterLevel) {
            waterLevel.style.height = '60%';
            waterLevel.classList.add('filling');
        }

        const animate = () => {
            const elapsed = Date.now() - startTime;
            this.progress = Math.min((elapsed / totalMs) * 100, 100);

            // Determinar fase actual
            let phaseProgress = 0;
            let currentPhase = this.phases[0];
            let accumulatedDuration = 0;

            for (const phase of this.phases) {
                if (this.progress <= accumulatedDuration + phase.duration) {
                    currentPhase = phase;
                    phaseProgress = (this.progress - accumulatedDuration) / phase.duration;
                    break;
                }
                accumulatedDuration += phase.duration;
            }

            // Velocidad del tambor según fase
            let speed = baseSpeed * intensityFactor;
            if (currentPhase.name === 'Centrifugado') {
                speed *= 3;
            } else if (currentPhase.name === 'Lavado') {
                speed *= 1.5;
            }

            this.drumAngle += speed;
            this.drawDrum(speed);

            // Crear burbujas
            if (Math.random() < 0.1 && currentPhase.name !== 'Centrifugado') {
                this.createBubble();
            }

            // Actualizar tiempo
            const remainingMs = totalMs - elapsed;
            const remainingMin = Math.ceil(remainingMs / 1000);
            const displayMin = Math.floor(remainingMin / 60);
            const displaySec = remainingMin % 60;
            const timeStr = `${displayMin.toString().padStart(2, '0')}:${displaySec.toString().padStart(2, '0')}`;

            this.updateDisplay(timeStr, currentPhase.name, intensity);
            this.updateProgress(this.progress, `${remainingMin} min`);

            // Ajustar nivel de agua según fase
            if (waterLevel) {
                if (currentPhase.name === 'Centrifugado') {
                    waterLevel.style.height = '20%';
                } else if (currentPhase.name === 'Enjuague') {
                    waterLevel.style.height = '70%';
                }
            }

            if (this.progress < 100) {
                this.animationFrame = requestAnimationFrame(animate);
            } else {
                this.completeCycle();
            }
        };

        animate();
    }

    completeCycle() {
        this.isRunning = false;
        this.updateDisplay('00:00', 'COMPLETADO', 0);
        this.updateProgress(100, '0 min');

        // Efecto de completado
        const washer = this.container.querySelector('.washer-machine');
        if (washer) {
            washer.classList.add('cycle-complete');
            setTimeout(() => washer.classList.remove('cycle-complete'), 2000);
        }

        // Drenar agua
        const waterLevel = this.container.querySelector('.water-level');
        if (waterLevel) {
            waterLevel.style.height = '0%';
        }
    }

    stop() {
        this.isRunning = false;
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
        this.updateDisplay('--:--', 'DETENIDO', 0);
    }

    reset() {
        this.stop();
        this.progress = 0;
        this.drumAngle = 0;
        this.drawDrum(0);
        this.updateDisplay('--:--', 'LISTO', 0);
        this.updateProgress(0, '--');

        const waterLevel = this.container.querySelector('.water-level');
        if (waterLevel) {
            waterLevel.style.height = '0%';
        }
    }
}

// Exportar
window.WashingAnimation = WashingAnimation;

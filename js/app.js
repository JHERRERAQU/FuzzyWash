/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * CONTROLADOR PRINCIPAL DE LA APLICACIÓN
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Orquesta todos los componentes: motor difuso, visualizaciones,
 * animaciones y contenido pedagógico.
 */

class FuzzyWashingApp {
    constructor() {
        this.engine = new FuzzyEngine();
        this.charts = new FuzzyCharts();
        this.animation = null;

        this.currentInputs = {
            suciedad: 50,
            cantidad: 5,
            tipoTela: 50
        };

        this.init();
    }

    init() {
        // Inicializar sliders
        this.initSliders();

        // Inicializar animación de lavadora
        this.animation = new WashingAnimation('washer-animation');

        // Inicializar escenarios
        this.initScenarios();

        // Inicializar modal pedagógico
        this.initPedagogicalModal();

        // Primera evaluación
        this.evaluate();

        // Event listeners
        document.getElementById('start-cycle')?.addEventListener('click', () => this.startCycle());
        document.getElementById('stop-cycle')?.addEventListener('click', () => this.stopCycle());
        document.getElementById('learn-more')?.addEventListener('click', () => this.openPedagogicalModal());
    }

    initSliders() {
        const sliderConfigs = [
            { id: 'suciedad', min: 0, max: 100, variable: 'suciedad' },
            { id: 'cantidad', min: 0, max: 10, variable: 'cantidad' },
            { id: 'tipoTela', min: 0, max: 100, variable: 'tipoTela' }
        ];

        sliderConfigs.forEach(config => {
            const slider = document.getElementById(`slider-${config.id}`);
            const valueDisplay = document.getElementById(`value-${config.id}`);

            if (slider) {
                slider.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    this.currentInputs[config.variable] = value;

                    if (valueDisplay) {
                        if (config.id === 'cantidad') {
                            valueDisplay.textContent = `${value.toFixed(1)} kg`;
                        } else {
                            valueDisplay.textContent = `${Math.round(value)}%`;
                        }
                    }

                    this.evaluate();
                });
            }
        });
    }

    initScenarios() {
        const container = document.getElementById('scenarios-container');
        if (!container) return;

        container.innerHTML = PedagogicalContent.scenarios.map(scenario => `
            <button class="scenario-btn" data-scenario="${scenario.id}" title="${scenario.story}">
                <span class="scenario-name">${scenario.name}</span>
                <span class="scenario-desc">${scenario.description}</span>
            </button>
        `).join('');

        container.querySelectorAll('.scenario-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const scenarioId = btn.dataset.scenario;
                this.loadScenario(scenarioId);
            });
        });
    }

    loadScenario(scenarioId) {
        const scenario = PedagogicalContent.scenarios.find(s => s.id === scenarioId);
        if (!scenario) return;

        // Actualizar sliders
        document.getElementById('slider-suciedad').value = scenario.inputs.suciedad;
        document.getElementById('slider-cantidad').value = scenario.inputs.cantidad;
        document.getElementById('slider-tipoTela').value = scenario.inputs.tipoTela;

        // Actualizar valores mostrados
        document.getElementById('value-suciedad').textContent = `${scenario.inputs.suciedad}%`;
        document.getElementById('value-cantidad').textContent = `${scenario.inputs.cantidad.toFixed(1)} kg`;
        document.getElementById('value-tipoTela').textContent = `${scenario.inputs.tipoTela}%`;

        // Actualizar inputs internos
        this.currentInputs = { ...scenario.inputs };

        // Mostrar historia
        this.showScenarioStory(scenario);

        // Evaluar
        this.evaluate();

        // Marcar escenario activo
        document.querySelectorAll('.scenario-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.scenario === scenarioId);
        });
    }

    showScenarioStory(scenario) {
        const storyContainer = document.getElementById('scenario-story');
        if (!storyContainer) return;

        storyContainer.innerHTML = `
            <div class="story-content">
                <h4>${scenario.name}</h4>
                <p>${scenario.story}</p>
            </div>
        `;
        storyContainer.classList.add('visible');

        setTimeout(() => storyContainer.classList.remove('visible'), 5000);
    }

    evaluate() {
        // Ejecutar motor difuso
        const result = this.engine.evaluate(this.currentInputs);

        // Actualizar gráficos de entrada
        this.charts.drawMembershipFunctions('chart-suciedad', this.engine, 'suciedad', this.currentInputs.suciedad, true);
        this.charts.drawMembershipFunctions('chart-cantidad', this.engine, 'cantidad', this.currentInputs.cantidad, true);
        this.charts.drawMembershipFunctions('chart-tipoTela', this.engine, 'tipoTela', this.currentInputs.tipoTela, true);

        // Actualizar gráficos de salida
        this.charts.drawOutputArea('chart-duracion', this.engine, 'duracion',
            result.inference.duracion, result.outputs.duracion);
        this.charts.drawOutputArea('chart-intensidad', this.engine, 'intensidad',
            result.inference.intensidad, result.outputs.intensidad);
        this.charts.drawOutputArea('chart-agua', this.engine, 'agua',
            result.inference.agua, result.outputs.agua);

        // Actualizar resultados
        this.updateResults(result);

        // Actualizar reglas activadas
        this.updateActivatedRules(result.activatedRules);

        // Actualizar barras de fuzzificación
        this.updateFuzzificationBars(result.fuzzified);
    }

    updateResults(result) {
        const outputs = result.outputs;

        // Actualizar valores grandes
        document.getElementById('result-duracion').textContent = `${Math.round(outputs.duracion)} min`;
        document.getElementById('result-intensidad').textContent = `${Math.round(outputs.intensidad)}%`;
        document.getElementById('result-agua').textContent = `${Math.round(outputs.agua)} L`;

        // Actualizar barras de progreso
        const duracionBar = document.getElementById('bar-duracion');
        const intensidadBar = document.getElementById('bar-intensidad');
        const aguaBar = document.getElementById('bar-agua');

        if (duracionBar) duracionBar.style.width = `${((outputs.duracion - 15) / 75) * 100}%`;
        if (intensidadBar) intensidadBar.style.width = `${outputs.intensidad}%`;
        if (aguaBar) aguaBar.style.width = `${((outputs.agua - 20) / 60) * 100}%`;

        // Actualizar indicadores de nivel
        this.updateLevelIndicators(outputs);
    }

    updateLevelIndicators(outputs) {
        // Duración
        const duracionLevel = outputs.duracion < 35 ? 'low' : outputs.duracion > 65 ? 'high' : 'medium';
        document.getElementById('level-duracion')?.setAttribute('data-level', duracionLevel);

        // Intensidad
        const intensidadLevel = outputs.intensidad < 35 ? 'low' : outputs.intensidad > 65 ? 'high' : 'medium';
        document.getElementById('level-intensidad')?.setAttribute('data-level', intensidadLevel);

        // Agua
        const aguaLevel = outputs.agua < 40 ? 'low' : outputs.agua > 60 ? 'high' : 'medium';
        document.getElementById('level-agua')?.setAttribute('data-level', aguaLevel);
    }

    updateActivatedRules(activatedRules) {
        const container = document.getElementById('activated-rules');
        if (!container) return;

        // Ordenar por fuerza de activación
        const sortedRules = [...activatedRules].sort((a, b) => b.strength - a.strength);

        // Mostrar las primeras 5 reglas
        const topRules = sortedRules.slice(0, 5);

        container.innerHTML = topRules.map(item =>
            PedagogicalContent.explainRule(item.rule, item.strength)
        ).join('');

        // Actualizar contador
        const counter = document.getElementById('rules-counter');
        if (counter) {
            counter.textContent = `${activatedRules.length} reglas activadas`;
        }
    }

    updateFuzzificationBars(fuzzified) {
        for (const [varName, sets] of Object.entries(fuzzified)) {
            for (const [setName, value] of Object.entries(sets)) {
                const bar = document.getElementById(`fuzz-${varName}-${setName}`);
                if (bar) {
                    bar.style.width = `${value * 100}%`;
                    bar.setAttribute('data-value', value.toFixed(2));
                }
            }
        }
    }

    startCycle() {
        const result = this.engine.evaluate(this.currentInputs);
        const duration = result.outputs.duracion;
        const intensity = result.outputs.intensidad;

        // Deshabilitar controles
        document.querySelectorAll('.control-slider').forEach(s => s.disabled = true);
        document.querySelectorAll('.scenario-btn').forEach(b => b.disabled = true);
        document.getElementById('start-cycle').disabled = true;
        document.getElementById('stop-cycle').disabled = false;

        // Iniciar animación
        this.animation.startCycle(duration, intensity);
    }

    stopCycle() {
        // Habilitar controles
        document.querySelectorAll('.control-slider').forEach(s => s.disabled = false);
        document.querySelectorAll('.scenario-btn').forEach(b => b.disabled = false);
        document.getElementById('start-cycle').disabled = false;
        document.getElementById('stop-cycle').disabled = true;

        // Detener animación
        this.animation.reset();
    }

    initPedagogicalModal() {
        const modal = document.getElementById('pedagogical-modal');
        const closeBtn = modal?.querySelector('.modal-close');
        const tabBtns = modal?.querySelectorAll('.tab-btn');

        closeBtn?.addEventListener('click', () => this.closePedagogicalModal());

        tabBtns?.forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                this.switchTab(tab);
            });
        });

        // Cerrar al hacer clic fuera
        modal?.addEventListener('click', (e) => {
            if (e.target === modal) this.closePedagogicalModal();
        });
    }

    openPedagogicalModal() {
        const modal = document.getElementById('pedagogical-modal');
        if (modal) {
            modal.classList.add('visible');
            document.body.style.overflow = 'hidden';
            this.switchTab('intro');
        }
    }

    closePedagogicalModal() {
        const modal = document.getElementById('pedagogical-modal');
        if (modal) {
            modal.classList.remove('visible');
            document.body.style.overflow = '';
        }
    }

    switchTab(tabName) {
        const modal = document.getElementById('pedagogical-modal');
        const tabBtns = modal?.querySelectorAll('.tab-btn');
        const content = modal?.querySelector('.modal-content-body');

        // Actualizar botones activos
        tabBtns?.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // Mostrar contenido
        const contentMap = {
            intro: PedagogicalContent.introduction,
            sets: PedagogicalContent.fuzzySets,
            inference: PedagogicalContent.inferenceProcess,
            application: PedagogicalContent.washingMachineApplication
        };

        const tabContent = contentMap[tabName];
        if (content && tabContent) {
            content.innerHTML = `
                <h2>${tabContent.title}</h2>
                ${tabContent.content}
            `;
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.app = new FuzzyWashingApp();
});

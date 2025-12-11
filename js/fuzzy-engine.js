/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * MOTOR DE LÓGICA DIFUSA - LAVADORA INTELIGENTE
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Este módulo implementa un sistema de control difuso completo tipo Mamdani
 * para simular el comportamiento inteligente de una lavadora.
 * 
 * CONCEPTOS CLAVE:
 * ────────────────
 * 1. FUZZIFICACIÓN: Convierte valores numéricos crisp en grados de pertenencia difusos
 * 2. INFERENCIA: Aplica las reglas difusas usando los grados de pertenencia
 * 3. AGREGACIÓN: Combina los resultados de todas las reglas
 * 4. DEFUZZIFICACIÓN: Convierte el resultado difuso en un valor numérico crisp
 * 
 * @author Proyecto Pedagógico de Lógica Difusa
 * @version 1.0.0
 */

// ═══════════════════════════════════════════════════════════════════════════════
// CLASE PRINCIPAL: FuzzyEngine
// ═══════════════════════════════════════════════════════════════════════════════

class FuzzyEngine {
    constructor() {
        // Definición de variables lingüísticas de ENTRADA
        this.inputVariables = {
            /**
             * NIVEL DE SUCIEDAD
             * ─────────────────
             * Universo de discurso: 0-100 (porcentaje de suciedad)
             * Conjuntos difusos: bajo, medio, alto
             */
            suciedad: {
                name: 'Nivel de Suciedad',
                universe: [0, 100],
                sets: {
                    bajo: { type: 'trapezoid', params: [0, 0, 20, 40] },
                    medio: { type: 'triangle', params: [30, 50, 70] },
                    alto: { type: 'trapezoid', params: [60, 80, 100, 100] }
                }
            },

            /**
             * CANTIDAD DE ROPA
             * ────────────────
             * Universo de discurso: 0-10 kg
             * Conjuntos difusos: poca, normal, mucha
             */
            cantidad: {
                name: 'Cantidad de Ropa',
                universe: [0, 10],
                sets: {
                    poca: { type: 'trapezoid', params: [0, 0, 2, 4] },
                    normal: { type: 'triangle', params: [3, 5, 7] },
                    mucha: { type: 'trapezoid', params: [6, 8, 10, 10] }
                }
            },

            /**
             * TIPO DE TELA
             * ────────────
             * Universo de discurso: 0-100 (escala de robustez)
             * 0 = Muy delicada (seda), 100 = Muy pesada (jeans, toallas)
             * Conjuntos difusos: delicada, normal, pesada
             */
            tipoTela: {
                name: 'Tipo de Tela',
                universe: [0, 100],
                sets: {
                    delicada: { type: 'trapezoid', params: [0, 0, 20, 40] },
                    normal: { type: 'triangle', params: [30, 50, 70] },
                    pesada: { type: 'trapezoid', params: [60, 80, 100, 100] }
                }
            }
        };

        // Definición de variables lingüísticas de SALIDA
        this.outputVariables = {
            /**
             * DURACIÓN DEL LAVADO
             * ───────────────────
             * Universo de discurso: 15-90 minutos
             * Conjuntos difusos: corta, media, larga
             */
            duracion: {
                name: 'Duración del Lavado',
                unit: 'min',
                universe: [15, 90],
                sets: {
                    corta: { type: 'trapezoid', params: [15, 15, 25, 40] },
                    media: { type: 'triangle', params: [35, 50, 65] },
                    larga: { type: 'trapezoid', params: [55, 70, 90, 90] }
                }
            },

            /**
             * INTENSIDAD DEL CICLO
             * ────────────────────
             * Universo de discurso: 0-100%
             * Conjuntos difusos: suave, normal, intenso
             */
            intensidad: {
                name: 'Intensidad del Ciclo',
                unit: '%',
                universe: [0, 100],
                sets: {
                    suave: { type: 'trapezoid', params: [0, 0, 20, 40] },
                    normal: { type: 'triangle', params: [30, 50, 70] },
                    intenso: { type: 'trapezoid', params: [60, 80, 100, 100] }
                }
            },

            /**
             * CANTIDAD DE AGUA
             * ────────────────
             * Universo de discurso: 20-80 litros
             * Conjuntos difusos: poca, moderada, abundante
             */
            agua: {
                name: 'Cantidad de Agua',
                unit: 'L',
                universe: [20, 80],
                sets: {
                    poca: { type: 'trapezoid', params: [20, 20, 30, 40] },
                    moderada: { type: 'triangle', params: [35, 50, 65] },
                    abundante: { type: 'trapezoid', params: [55, 65, 80, 80] }
                }
            }
        };

        // Inicializar reglas difusas
        this.rules = this.initializeRules();
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // FUNCIONES DE PERTENENCIA
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Calcula el grado de pertenencia de un valor a un conjunto difuso triangular
     * 
     * FORMA VISUAL:
     *        1 |      /\
     *          |     /  \
     *          |    /    \
     *        0 |___/______\___
     *             a   b   c
     * 
     * @param {number} x - Valor de entrada
     * @param {number} a - Punto izquierdo (pertenencia = 0)
     * @param {number} b - Punto central (pertenencia = 1)
     * @param {number} c - Punto derecho (pertenencia = 0)
     * @returns {number} Grado de pertenencia [0, 1]
     */
    triangularMembership(x, a, b, c) {
        if (x <= a || x >= c) return 0;
        if (x === b) return 1;
        if (x < b) return (x - a) / (b - a);
        return (c - x) / (c - b);
    }

    /**
     * Calcula el grado de pertenencia de un valor a un conjunto difuso trapezoidal
     * 
     * FORMA VISUAL:
     *        1 |     ______
     *          |    /      \
     *          |   /        \
     *        0 |__/          \__
     *            a  b      c  d
     * 
     * @param {number} x - Valor de entrada
     * @param {number} a - Punto izquierdo inferior
     * @param {number} b - Punto izquierdo superior
     * @param {number} c - Punto derecho superior
     * @param {number} d - Punto derecho inferior
     * @returns {number} Grado de pertenencia [0, 1]
     */
    trapezoidalMembership(x, a, b, c, d) {
        if (x <= a || x >= d) return 0;
        if (x >= b && x <= c) return 1;
        if (x < b) return (x - a) / (b - a);
        return (d - x) / (d - c);
    }

    /**
     * Calcula el grado de pertenencia según el tipo de función
     * @param {number} value - Valor a evaluar
     * @param {Object} set - Definición del conjunto difuso
     * @returns {number} Grado de pertenencia [0, 1]
     */
    getMembership(value, set) {
        const params = set.params;
        if (set.type === 'triangle') {
            return this.triangularMembership(value, params[0], params[1], params[2]);
        } else if (set.type === 'trapezoid') {
            return this.trapezoidalMembership(value, params[0], params[1], params[2], params[3]);
        }
        return 0;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // FUZZIFICACIÓN
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * FUZZIFICACIÓN: Convierte valores crisp en grados de pertenencia difusos
     * 
     * Este proceso toma los valores numéricos exactos (crisp) de las entradas
     * y calcula qué tan pertenecientes son a cada conjunto difuso.
     * 
     * @param {Object} inputs - Valores de entrada { suciedad, cantidad, tipoTela }
     * @returns {Object} Grados de pertenencia para cada variable y conjunto
     */
    fuzzify(inputs) {
        const fuzzified = {};

        for (const [varName, variable] of Object.entries(this.inputVariables)) {
            fuzzified[varName] = {};
            const value = inputs[varName];

            for (const [setName, set] of Object.entries(variable.sets)) {
                fuzzified[varName][setName] = this.getMembership(value, set);
            }
        }

        return fuzzified;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // BASE DE REGLAS DIFUSAS
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * Inicializa la base de reglas difusas
     * 
     * Cada regla tiene la forma:
     * SI (condición1 Y condición2 Y condición3) ENTONCES (consecuencia1, consecuencia2, consecuencia3)
     * 
     * Las reglas están diseñadas para comportarse inteligentemente:
     * - Más suciedad → Mayor duración e intensidad
     * - Más ropa → Más agua
     * - Tela delicada → Menor intensidad
     */
    initializeRules() {
        return [
            // ═══════════════════════════════════════════════════════════════
            // REGLAS PARA SUCIEDAD BAJA
            // ═══════════════════════════════════════════════════════════════

            // Suciedad baja + Poca ropa
            {
                conditions: { suciedad: 'bajo', cantidad: 'poca', tipoTela: 'delicada' },
                consequences: { duracion: 'corta', intensidad: 'suave', agua: 'poca' },
                description: 'Ropa delicada, poca suciedad, poca cantidad: ciclo suave y corto'
            },
            {
                conditions: { suciedad: 'bajo', cantidad: 'poca', tipoTela: 'normal' },
                consequences: { duracion: 'corta', intensidad: 'suave', agua: 'poca' },
                description: 'Ropa normal, poca suciedad, poca cantidad: ciclo económico'
            },
            {
                conditions: { suciedad: 'bajo', cantidad: 'poca', tipoTela: 'pesada' },
                consequences: { duracion: 'corta', intensidad: 'normal', agua: 'poca' },
                description: 'Ropa pesada pero poca: intensidad normal, poco tiempo'
            },

            // Suciedad baja + Cantidad normal
            {
                conditions: { suciedad: 'bajo', cantidad: 'normal', tipoTela: 'delicada' },
                consequences: { duracion: 'corta', intensidad: 'suave', agua: 'moderada' },
                description: 'Delicados en cantidad normal: suavidad prioritaria'
            },
            {
                conditions: { suciedad: 'bajo', cantidad: 'normal', tipoTela: 'normal' },
                consequences: { duracion: 'corta', intensidad: 'normal', agua: 'moderada' },
                description: 'Lavado estándar económico'
            },
            {
                conditions: { suciedad: 'bajo', cantidad: 'normal', tipoTela: 'pesada' },
                consequences: { duracion: 'media', intensidad: 'normal', agua: 'moderada' },
                description: 'Telas pesadas requieren más tiempo incluso con poca suciedad'
            },

            // Suciedad baja + Mucha ropa
            {
                conditions: { suciedad: 'bajo', cantidad: 'mucha', tipoTela: 'delicada' },
                consequences: { duracion: 'media', intensidad: 'suave', agua: 'abundante' },
                description: 'Mucha ropa delicada: más agua, más tiempo, máxima suavidad'
            },
            {
                conditions: { suciedad: 'bajo', cantidad: 'mucha', tipoTela: 'normal' },
                consequences: { duracion: 'media', intensidad: 'normal', agua: 'abundante' },
                description: 'Carga completa, poca suciedad: ciclo medio'
            },
            {
                conditions: { suciedad: 'bajo', cantidad: 'mucha', tipoTela: 'pesada' },
                consequences: { duracion: 'media', intensidad: 'normal', agua: 'abundante' },
                description: 'Mucha ropa pesada: necesita bastante agua'
            },

            // ═══════════════════════════════════════════════════════════════
            // REGLAS PARA SUCIEDAD MEDIA
            // ═══════════════════════════════════════════════════════════════

            // Suciedad media + Poca ropa
            {
                conditions: { suciedad: 'medio', cantidad: 'poca', tipoTela: 'delicada' },
                consequences: { duracion: 'media', intensidad: 'suave', agua: 'poca' },
                description: 'Delicados sucios: más tiempo manteniendo suavidad'
            },
            {
                conditions: { suciedad: 'medio', cantidad: 'poca', tipoTela: 'normal' },
                consequences: { duracion: 'media', intensidad: 'normal', agua: 'poca' },
                description: 'Ciclo estándar para suciedad moderada'
            },
            {
                conditions: { suciedad: 'medio', cantidad: 'poca', tipoTela: 'pesada' },
                consequences: { duracion: 'media', intensidad: 'intenso', agua: 'moderada' },
                description: 'Ropa pesada sucia: requiere intensidad'
            },

            // Suciedad media + Cantidad normal
            {
                conditions: { suciedad: 'medio', cantidad: 'normal', tipoTela: 'delicada' },
                consequences: { duracion: 'media', intensidad: 'suave', agua: 'moderada' },
                description: 'Balance entre limpieza y cuidado del tejido'
            },
            {
                conditions: { suciedad: 'medio', cantidad: 'normal', tipoTela: 'normal' },
                consequences: { duracion: 'media', intensidad: 'normal', agua: 'moderada' },
                description: 'CICLO ESTÁNDAR - El más común'
            },
            {
                conditions: { suciedad: 'medio', cantidad: 'normal', tipoTela: 'pesada' },
                consequences: { duracion: 'larga', intensidad: 'intenso', agua: 'moderada' },
                description: 'Telas pesadas requieren ciclo más largo'
            },

            // Suciedad media + Mucha ropa
            {
                conditions: { suciedad: 'medio', cantidad: 'mucha', tipoTela: 'delicada' },
                consequences: { duracion: 'larga', intensidad: 'suave', agua: 'abundante' },
                description: 'Mucha ropa delicada sucia: tratamiento especial'
            },
            {
                conditions: { suciedad: 'medio', cantidad: 'mucha', tipoTela: 'normal' },
                consequences: { duracion: 'media', intensidad: 'normal', agua: 'abundante' },
                description: 'Carga completa estándar'
            },
            {
                conditions: { suciedad: 'medio', cantidad: 'mucha', tipoTela: 'pesada' },
                consequences: { duracion: 'larga', intensidad: 'intenso', agua: 'abundante' },
                description: 'Carga completa pesada: máximos recursos'
            },

            // ═══════════════════════════════════════════════════════════════
            // REGLAS PARA SUCIEDAD ALTA
            // ═══════════════════════════════════════════════════════════════

            // Suciedad alta + Poca ropa
            {
                conditions: { suciedad: 'alto', cantidad: 'poca', tipoTela: 'delicada' },
                consequences: { duracion: 'larga', intensidad: 'normal', agua: 'moderada' },
                description: 'Delicados muy sucios: más tiempo, intensidad controlada'
            },
            {
                conditions: { suciedad: 'alto', cantidad: 'poca', tipoTela: 'normal' },
                consequences: { duracion: 'larga', intensidad: 'intenso', agua: 'moderada' },
                description: 'Ropa muy sucia: ciclo intensivo'
            },
            {
                conditions: { suciedad: 'alto', cantidad: 'poca', tipoTela: 'pesada' },
                consequences: { duracion: 'larga', intensidad: 'intenso', agua: 'moderada' },
                description: 'Telas pesadas muy sucias: máxima intensidad'
            },

            // Suciedad alta + Cantidad normal
            {
                conditions: { suciedad: 'alto', cantidad: 'normal', tipoTela: 'delicada' },
                consequences: { duracion: 'larga', intensidad: 'normal', agua: 'abundante' },
                description: 'Delicados muy sucios en cantidad: balance difícil'
            },
            {
                conditions: { suciedad: 'alto', cantidad: 'normal', tipoTela: 'normal' },
                consequences: { duracion: 'larga', intensidad: 'intenso', agua: 'abundante' },
                description: 'Ciclo de limpieza profunda'
            },
            {
                conditions: { suciedad: 'alto', cantidad: 'normal', tipoTela: 'pesada' },
                consequences: { duracion: 'larga', intensidad: 'intenso', agua: 'abundante' },
                description: 'Ropa de trabajo muy sucia: máximo poder'
            },

            // Suciedad alta + Mucha ropa
            {
                conditions: { suciedad: 'alto', cantidad: 'mucha', tipoTela: 'delicada' },
                consequences: { duracion: 'larga', intensidad: 'normal', agua: 'abundante' },
                description: 'Situación compleja: mucha ropa delicada muy sucia'
            },
            {
                conditions: { suciedad: 'alto', cantidad: 'mucha', tipoTela: 'normal' },
                consequences: { duracion: 'larga', intensidad: 'intenso', agua: 'abundante' },
                description: 'Lavado intensivo de carga completa'
            },
            {
                conditions: { suciedad: 'alto', cantidad: 'mucha', tipoTela: 'pesada' },
                consequences: { duracion: 'larga', intensidad: 'intenso', agua: 'abundante' },
                description: 'CICLO MÁXIMO - Todos los recursos al máximo'
            }
        ];
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // MOTOR DE INFERENCIA
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * INFERENCIA DIFUSA (Método Mamdani)
     * 
     * Para cada regla:
     * 1. Calcula la fuerza de activación (mínimo de las pertenencias de las condiciones)
     * 2. Recorta la función de pertenencia de salida según esa fuerza
     * 
     * @param {Object} fuzzified - Grados de pertenencia de las entradas
     * @returns {Object} Resultados de la inferencia por variable de salida
     */
    infer(fuzzified) {
        const inference = {
            duracion: [],
            intensidad: [],
            agua: []
        };

        const activatedRules = [];

        for (const rule of this.rules) {
            // Calcular fuerza de activación (operador AND = mínimo)
            const activations = [];

            for (const [varName, setName] of Object.entries(rule.conditions)) {
                activations.push(fuzzified[varName][setName]);
            }

            // Fuerza de la regla = mínimo de todas las condiciones
            const ruleStrength = Math.min(...activations);

            if (ruleStrength > 0) {
                activatedRules.push({
                    rule: rule,
                    strength: ruleStrength
                });

                // Agregar contribución a cada variable de salida
                for (const [varName, setName] of Object.entries(rule.consequences)) {
                    inference[varName].push({
                        set: setName,
                        strength: ruleStrength,
                        params: this.outputVariables[varName].sets[setName]
                    });
                }
            }
        }

        return { inference, activatedRules };
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // DEFUZZIFICACIÓN
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * DEFUZZIFICACIÓN: Convierte salidas difusas en valores crisp
     * 
     * Usa el método del CENTROIDE (Centro de Área):
     * - Muestrea el universo de discurso
     * - Calcula el área bajo la curva agregada
     * - Encuentra el centro de masa
     * 
     * @param {Object} inference - Resultados de la inferencia
     * @returns {Object} Valores crisp para cada variable de salida
     */
    defuzzify(inference) {
        const results = {};
        const resolution = 100; // Número de puntos de muestreo

        for (const [varName, contributions] of Object.entries(inference)) {
            const variable = this.outputVariables[varName];
            const [min, max] = variable.universe;
            const step = (max - min) / resolution;

            let numerator = 0;
            let denominator = 0;

            // Muestrear el universo de discurso
            for (let i = 0; i <= resolution; i++) {
                const x = min + i * step;

                // Encontrar el máximo grado de pertenencia en este punto
                // (agregación con operador máximo)
                let maxMembership = 0;

                for (const contribution of contributions) {
                    const membership = this.getMembership(x, contribution.params);
                    // Recortar con la fuerza de la regla (implicación Mamdani)
                    const clipped = Math.min(membership, contribution.strength);
                    maxMembership = Math.max(maxMembership, clipped);
                }

                // Fórmula del centroide
                numerator += x * maxMembership;
                denominator += maxMembership;
            }

            // Calcular el centroide
            results[varName] = denominator > 0 ? numerator / denominator : (min + max) / 2;
        }

        return results;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // MÉTODO PRINCIPAL: EVALUAR
    // ═══════════════════════════════════════════════════════════════════════════

    /**
     * EVALUACIÓN COMPLETA DEL SISTEMA DIFUSO
     * 
     * Ejecuta el pipeline completo:
     * 1. Fuzzificación
     * 2. Inferencia
     * 3. Defuzzificación
     * 
     * @param {Object} inputs - Valores de entrada
     * @returns {Object} Resultado completo con todas las etapas
     */
    evaluate(inputs) {
        // Paso 1: Fuzzificación
        const fuzzified = this.fuzzify(inputs);

        // Paso 2: Inferencia
        const { inference, activatedRules } = this.infer(fuzzified);

        // Paso 3: Defuzzificación
        const outputs = this.defuzzify(inference);

        return {
            inputs,
            fuzzified,
            inference,
            activatedRules,
            outputs,
            outputsFormatted: {
                duracion: `${Math.round(outputs.duracion)} min`,
                intensidad: `${Math.round(outputs.intensidad)}%`,
                agua: `${Math.round(outputs.agua)} L`
            }
        };
    }

    /**
     * Genera puntos para visualizar una función de pertenencia
     * @param {Object} variable - Variable difusa
     * @param {string} setName - Nombre del conjunto
     * @param {number} resolution - Número de puntos
     * @returns {Array} Puntos [x, y] para graficar
     */
    getMembershipPoints(variable, setName, resolution = 100) {
        const set = variable.sets[setName];
        const [min, max] = variable.universe;
        const step = (max - min) / resolution;
        const points = [];

        for (let i = 0; i <= resolution; i++) {
            const x = min + i * step;
            const y = this.getMembership(x, set);
            points.push({ x, y });
        }

        return points;
    }
}

// Exportar para uso en otros módulos
window.FuzzyEngine = FuzzyEngine;

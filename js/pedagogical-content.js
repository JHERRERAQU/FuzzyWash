/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * CONTENIDO PEDAGÓGICO - LÓGICA DIFUSA
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Material educativo integrado para explicar los conceptos de lógica difusa
 * de manera clara, visual e interactiva.
 */

const PedagogicalContent = {
    // ═══════════════════════════════════════════════════════════════════════════
    // INTRODUCCIÓN A LA LÓGICA DIFUSA
    // ═══════════════════════════════════════════════════════════════════════════

    introduction: {
        title: "🧠 ¿Qué es la Lógica Difusa?",
        content: `
            <div class="intro-section">
                <h3>De la Lógica Clásica a la Difusa</h3>
                <p>La <strong>lógica clásica</strong> solo permite dos estados: verdadero (1) o falso (0). 
                Pero el mundo real raramente es tan simple...</p>
                
                <div class="comparison-box">
                    <div class="classic-logic">
                        <h4>🔲 Lógica Clásica</h4>
                        <p>¿La ropa está sucia?</p>
                        <div class="logic-states">
                            <span class="state-false">NO (0)</span>
                            <span class="state-true">SÍ (1)</span>
                        </div>
                    </div>
                    <div class="fuzzy-logic">
                        <h4>🌈 Lógica Difusa</h4>
                        <p>¿Qué tan sucia está la ropa?</p>
                        <div class="fuzzy-scale">
                            <span style="opacity: 0.2">Limpia</span>
                            <span style="opacity: 0.4">Algo sucia</span>
                            <span style="opacity: 0.6">Sucia</span>
                            <span style="opacity: 0.8">Muy sucia</span>
                            <span style="opacity: 1">Extremadamente sucia</span>
                        </div>
                    </div>
                </div>
                
                <blockquote>
                    "La lógica difusa permite trabajar con la <em>incertidumbre</em> y la 
                    <em>vaguedad</em> inherentes al lenguaje humano."
                    <cite>— Lotfi A. Zadeh, 1965</cite>
                </blockquote>
            </div>
        `
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // CONJUNTOS DIFUSOS
    // ═══════════════════════════════════════════════════════════════════════════

    fuzzySets: {
        title: "📊 Conjuntos Difusos",
        content: `
            <div class="concept-section">
                <h3>Grado de Pertenencia</h3>
                <p>En un <strong>conjunto difuso</strong>, cada elemento tiene un <em>grado de pertenencia</em> 
                entre 0 y 1, no solo 0 o 1.</p>
                
                <div class="example-box">
                    <h4>Ejemplo: Temperatura "Cálida"</h4>
                    <table class="membership-table">
                        <tr>
                            <th>Temperatura</th>
                            <th>Grado de pertenencia a "Cálida"</th>
                        </tr>
                        <tr><td>15°C</td><td>0.0 (nada cálida)</td></tr>
                        <tr><td>20°C</td><td>0.3 (algo cálida)</td></tr>
                        <tr><td>25°C</td><td>0.7 (bastante cálida)</td></tr>
                        <tr><td>30°C</td><td>1.0 (completamente cálida)</td></tr>
                        <tr><td>35°C</td><td>0.8 (muy cálida, casi caliente)</td></tr>
                    </table>
                </div>
                
                <h3>Funciones de Pertenencia</h3>
                <p>Las funciones de pertenencia definen cómo calcular el grado de pertenencia:</p>
                
                <div class="function-types">
                    <div class="func-card">
                        <h4>Triangular</h4>
                        <pre>
    1 |      /\\
      |     /  \\
      |    /    \\
    0 |___/______\\___
           a  b  c
                        </pre>
                        <p>Ideal para valores con un pico claro</p>
                    </div>
                    <div class="func-card">
                        <h4>Trapezoidal</h4>
                        <pre>
    1 |     ______
      |    /      \\
      |   /        \\
    0 |__/          \\__
          a b    c d
                        </pre>
                        <p>Para rangos de valores con membresía total</p>
                    </div>
                </div>
            </div>
        `
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // PROCESO DE INFERENCIA
    // ═══════════════════════════════════════════════════════════════════════════

    inferenceProcess: {
        title: "⚙️ El Proceso de Inferencia Difusa",
        content: `
            <div class="process-section">
                <h3>4 Pasos del Sistema de Control Difuso</h3>
                
                <div class="process-steps">
                    <div class="step">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h4>FUZZIFICACIÓN</h4>
                            <p>Convertir valores numéricos exactos (crisp) en grados de pertenencia difusos.</p>
                            <div class="step-example">
                                <code>Suciedad = 65% → {bajo: 0.0, medio: 0.25, alto: 0.5}</code>
                            </div>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h4>EVALUACIÓN DE REGLAS</h4>
                            <p>Aplicar las reglas difusas tipo "SI...ENTONCES..." usando operadores AND (mínimo) y OR (máximo).</p>
                            <div class="step-example">
                                <code>SI suciedad ES alta Y cantidad ES mucha ENTONCES duración ES larga</code>
                            </div>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h4>AGREGACIÓN</h4>
                            <p>Combinar los resultados de todas las reglas activadas en un único conjunto difuso de salida.</p>
                            <div class="step-example">
                                Unir todas las áreas resultantes usando el operador máximo.
                            </div>
                        </div>
                    </div>
                    
                    <div class="step">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h4>DEFUZZIFICACIÓN</h4>
                            <p>Convertir el conjunto difuso de salida en un valor numérico exacto (crisp).</p>
                            <div class="step-example">
                                <strong>Método del Centroide:</strong> Encontrar el "centro de masa" del área.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // APLICACIÓN EN LAVADORAS
    // ═══════════════════════════════════════════════════════════════════════════

    washingMachineApplication: {
        title: "🧺 Lógica Difusa en Lavadoras",
        content: `
            <div class="application-section">
                <h3>¿Por qué Lógica Difusa en Electrodomésticos?</h3>
                
                <div class="benefits-grid">
                    <div class="benefit">
                        <span class="benefit-icon">🎯</span>
                        <h4>Decisiones Inteligentes</h4>
                        <p>La lavadora toma decisiones como lo haría un humano experto.</p>
                    </div>
                    <div class="benefit">
                        <span class="benefit-icon">💧</span>
                        <h4>Ahorro de Recursos</h4>
                        <p>Optimiza agua, energía y detergente según las necesidades reales.</p>
                    </div>
                    <div class="benefit">
                        <span class="benefit-icon">👕</span>
                        <h4>Cuidado de Prendas</h4>
                        <p>Ajusta la intensidad para proteger telas delicadas.</p>
                    </div>
                    <div class="benefit">
                        <span class="benefit-icon">⚡</span>
                        <h4>Eficiencia Energética</h4>
                        <p>Reduce tiempos de lavado cuando no es necesario un ciclo largo.</p>
                    </div>
                </div>
                
                <h3>Variables del Sistema</h3>
                
                <div class="variables-diagram">
                    <div class="inputs-box">
                        <h4>📥 ENTRADAS</h4>
                        <ul>
                            <li><strong>Nivel de Suciedad</strong><br><small>bajo | medio | alto</small></li>
                            <li><strong>Cantidad de Ropa</strong><br><small>poca | normal | mucha</small></li>
                            <li><strong>Tipo de Tela</strong><br><small>delicada | normal | pesada</small></li>
                        </ul>
                    </div>
                    <div class="process-box">
                        <h4>🧠 MOTOR DIFUSO</h4>
                        <p>27 reglas de inferencia</p>
                        <p>Método Mamdani</p>
                        <p>Defuzzificación por centroide</p>
                    </div>
                    <div class="outputs-box">
                        <h4>📤 SALIDAS</h4>
                        <ul>
                            <li><strong>Duración</strong><br><small>15-90 minutos</small></li>
                            <li><strong>Intensidad</strong><br><small>0-100%</small></li>
                            <li><strong>Cantidad de Agua</strong><br><small>20-80 litros</small></li>
                        </ul>
                    </div>
                </div>
            </div>
        `
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // ESCENARIOS PRÁCTICOS
    // ═══════════════════════════════════════════════════════════════════════════

    scenarios: [
        {
            id: 'delicados',
            name: '👗 Ropa Delicada',
            description: 'Blusa de seda con manchas ligeras',
            inputs: { suciedad: 25, cantidad: 2, tipoTela: 15 },
            story: `María tiene una blusa de seda que usó en una cena elegante. 
                    Tiene algunas manchas leves de la comida. La lavadora detecta 
                    que es tela delicada con poca suciedad y ajusta el ciclo 
                    para proteger la prenda.`
        },
        {
            id: 'deportiva',
            name: '🏃 Ropa Deportiva',
            description: 'Ropa de gimnasio muy sudada',
            inputs: { suciedad: 75, cantidad: 5, tipoTela: 50 },
            story: `Juan vuelve de un maratón con toda su ropa empapada de sudor. 
                    La lavadora identifica alto nivel de suciedad con cantidad 
                    normal de ropa y activa un ciclo intensivo para eliminar 
                    olores y manchas.`
        },
        {
            id: 'trabajo',
            name: '👷 Ropa de Trabajo',
            description: 'Overoles de mecánico llenos de grasa',
            inputs: { suciedad: 90, cantidad: 8, tipoTela: 85 },
            story: `Pedro trabaja en un taller mecánico. Sus overoles están 
                    cubiertos de grasa y aceite. La lavadora detecta la 
                    situación extrema y configura el ciclo máximo con 
                    toda su potencia.`
        },
        {
            id: 'bebe',
            name: '👶 Ropa de Bebé',
            description: 'Ropita de bebé ligeramente manchada',
            inputs: { suciedad: 40, cantidad: 3, tipoTela: 30 },
            story: `Ana lava la ropita de su bebé que tiene manchas de 
                    papilla. La lavadora usa un ciclo suave pero efectivo, 
                    protegiendo las fibras delicadas mientras elimina 
                    las manchas.`
        },
        {
            id: 'toallas',
            name: '🛁 Toallas y Sábanas',
            description: 'Carga completa de ropa de cama',
            inputs: { suciedad: 50, cantidad: 9, tipoTela: 70 },
            story: `Es día de lavar la ropa de cama. Muchas toallas y 
                    sábanas que necesitan un lavado profundo. La lavadora 
                    usa máxima agua y un ciclo largo para asegurar una 
                    limpieza completa.`
        }
    ],

    // ═══════════════════════════════════════════════════════════════════════════
    // GLOSARIO
    // ═══════════════════════════════════════════════════════════════════════════

    glossary: {
        'Conjunto Difuso': 'Conjunto donde los elementos tienen grados de pertenencia entre 0 y 1.',
        'Función de Pertenencia': 'Función que define el grado de pertenencia de cada valor al conjunto.',
        'Fuzzificación': 'Proceso de convertir valores crisp en grados de pertenencia difusos.',
        'Defuzzificación': 'Proceso de convertir un conjunto difuso en un valor numérico exacto.',
        'Centroide': 'Método de defuzzificación que calcula el centro de masa del área difusa.',
        'Inferencia Mamdani': 'Método de inferencia que usa el mínimo para AND y el máximo para agregación.',
        'Variable Lingüística': 'Variable cuyos valores son palabras o términos lingüísticos.',
        'Regla Difusa': 'Regla tipo SI-ENTONCES que relaciona antecedentes con consecuentes difusos.',
        'Universo de Discurso': 'Rango de valores posibles para una variable difusa.',
        'Valor Crisp': 'Valor numérico exacto, no difuso.'
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // MÉTODO PARA GENERAR TOOLTIPS
    // ═══════════════════════════════════════════════════════════════════════════

    getTooltip(term) {
        return this.glossary[term] || 'Término no encontrado en el glosario.';
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // MÉTODO PARA GENERAR EXPLICACIÓN DE REGLAS
    // ═══════════════════════════════════════════════════════════════════════════

    explainRule(rule, strength) {
        const conditions = Object.entries(rule.conditions)
            .map(([varName, value]) => {
                const names = {
                    suciedad: 'Suciedad',
                    cantidad: 'Cantidad',
                    tipoTela: 'Tipo de tela'
                };
                return `${names[varName]} es <strong>${value}</strong>`;
            })
            .join(' Y ');

        const consequences = Object.entries(rule.consequences)
            .map(([varName, value]) => {
                const names = {
                    duracion: 'Duración',
                    intensidad: 'Intensidad',
                    agua: 'Agua'
                };
                return `${names[varName]} → <strong>${value}</strong>`;
            })
            .join(', ');

        return `
            <div class="rule-explanation">
                <div class="rule-condition">
                    <span class="rule-if">SI</span> ${conditions}
                </div>
                <div class="rule-consequence">
                    <span class="rule-then">ENTONCES</span> ${consequences}
                </div>
                <div class="rule-strength">
                    Fuerza de activación: <span class="strength-value">${(strength * 100).toFixed(1)}%</span>
                </div>
                <div class="rule-desc">${rule.description}</div>
            </div>
        `;
    }
};

// Exportar
window.PedagogicalContent = PedagogicalContent;

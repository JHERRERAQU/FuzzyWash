/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * VISUALIZACIONES - GRÁFICOS DE CANVAS
 * ═══════════════════════════════════════════════════════════════════════════════
 * 
 * Este módulo maneja todas las visualizaciones gráficas del sistema difuso,
 * incluyendo funciones de pertenencia, áreas de activación y resultados.
 */

class FuzzyCharts {
    constructor() {
        this.colors = {
            bajo: '#10b981',      // Verde esmeralda
            medio: '#f59e0b',     // Ámbar
            alto: '#ef4444',      // Rojo
            poca: '#10b981',
            normal: '#f59e0b',
            mucha: '#ef4444',
            delicada: '#ec4899',  // Rosa
            pesada: '#8b5cf6',    // Púrpura
            corta: '#10b981',
            media: '#f59e0b',
            larga: '#ef4444',
            suave: '#10b981',
            intenso: '#ef4444',
            moderada: '#f59e0b',
            abundante: '#3b82f6', // Azul
            grid: 'rgba(255, 255, 255, 0.1)',
            axis: 'rgba(255, 255, 255, 0.3)',
            text: 'rgba(255, 255, 255, 0.8)',
            marker: '#00d4ff',
            markerGlow: 'rgba(0, 212, 255, 0.3)'
        };
    }

    /**
     * Dibuja los ejes del gráfico
     */
    drawAxes(ctx, width, height, padding, xLabel, yLabel, xRange) {
        ctx.strokeStyle = this.colors.axis;
        ctx.lineWidth = 1;

        // Eje X
        ctx.beginPath();
        ctx.moveTo(padding, height - padding);
        ctx.lineTo(width - padding, height - padding);
        ctx.stroke();

        // Eje Y
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, height - padding);
        ctx.stroke();

        // Etiquetas
        ctx.fillStyle = this.colors.text;
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'center';

        // Etiqueta eje X
        ctx.fillText(xLabel, width / 2, height - 5);

        // Valores en eje X
        const xStep = (xRange[1] - xRange[0]) / 4;
        for (let i = 0; i <= 4; i++) {
            const value = xRange[0] + i * xStep;
            const x = padding + (i / 4) * (width - 2 * padding);
            ctx.fillText(Math.round(value).toString(), x, height - padding + 15);
        }

        // Valores en eje Y
        ctx.textAlign = 'right';
        ctx.fillText('1.0', padding - 5, padding + 5);
        ctx.fillText('0.5', padding - 5, height / 2);
        ctx.fillText('0', padding - 5, height - padding);

        // Grid horizontal
        ctx.strokeStyle = this.colors.grid;
        ctx.setLineDash([3, 3]);

        for (let i = 1; i <= 4; i++) {
            const y = padding + (i / 4) * (height - 2 * padding);
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        }

        ctx.setLineDash([]);
    }

    /**
     * Dibuja las funciones de pertenencia para una variable
     */
    drawMembershipFunctions(canvasId, engine, variableName, currentValue = null, isInput = true) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const padding = 40;

        // Limpiar canvas
        ctx.clearRect(0, 0, width, height);

        // Obtener variable
        const variables = isInput ? engine.inputVariables : engine.outputVariables;
        const variable = variables[variableName];
        if (!variable) return;

        const [xMin, xMax] = variable.universe;

        // Dibujar ejes
        this.drawAxes(ctx, width, height, padding, variable.name, 'μ', variable.universe);

        // Dibujar cada conjunto difuso
        for (const [setName, set] of Object.entries(variable.sets)) {
            const points = engine.getMembershipPoints({ universe: variable.universe, sets: { [setName]: set } }, setName);

            ctx.beginPath();
            ctx.strokeStyle = this.colors[setName] || '#ffffff';
            ctx.lineWidth = 2;

            points.forEach((point, index) => {
                const x = padding + ((point.x - xMin) / (xMax - xMin)) * (width - 2 * padding);
                const y = height - padding - point.y * (height - 2 * padding);

                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });

            ctx.stroke();

            // Área con gradiente
            ctx.fillStyle = this.colors[setName] + '20';
            ctx.lineTo(width - padding, height - padding);
            ctx.lineTo(padding, height - padding);
            ctx.closePath();
            ctx.fill();

            // Etiqueta del conjunto
            const labelX = this.getLabelPosition(set, xMin, xMax, width, padding);
            ctx.fillStyle = this.colors[setName];
            ctx.font = 'bold 10px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(setName.toUpperCase(), labelX, padding - 10);
        }

        // Dibujar línea del valor actual
        if (currentValue !== null) {
            const x = padding + ((currentValue - xMin) / (xMax - xMin)) * (width - 2 * padding);

            // Línea vertical
            ctx.strokeStyle = this.colors.marker;
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 3]);
            ctx.beginPath();
            ctx.moveTo(x, padding);
            ctx.lineTo(x, height - padding);
            ctx.stroke();
            ctx.setLineDash([]);

            // Puntos de intersección
            for (const [setName, set] of Object.entries(variable.sets)) {
                const membership = engine.getMembership(currentValue, set);
                if (membership > 0) {
                    const y = height - padding - membership * (height - 2 * padding);

                    // Glow
                    ctx.beginPath();
                    ctx.arc(x, y, 8, 0, Math.PI * 2);
                    ctx.fillStyle = this.colors.markerGlow;
                    ctx.fill();

                    // Punto
                    ctx.beginPath();
                    ctx.arc(x, y, 4, 0, Math.PI * 2);
                    ctx.fillStyle = this.colors.marker;
                    ctx.fill();

                    // Valor
                    ctx.fillStyle = '#ffffff';
                    ctx.font = 'bold 10px Inter, sans-serif';
                    ctx.fillText(membership.toFixed(2), x + 15, y);
                }
            }

            // Valor actual
            ctx.fillStyle = this.colors.marker;
            ctx.font = 'bold 12px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(currentValue.toFixed(1), x, height - padding + 30);
        }
    }

    /**
     * Calcula la posición de la etiqueta basada en el tipo de función
     */
    getLabelPosition(set, xMin, xMax, width, padding) {
        const params = set.params;
        let center;

        if (set.type === 'triangle') {
            center = params[1];
        } else {
            center = (params[1] + params[2]) / 2;
        }

        return padding + ((center - xMin) / (xMax - xMin)) * (width - 2 * padding);
    }

    /**
     * Dibuja el área de salida defuzzificada
     */
    drawOutputArea(canvasId, engine, variableName, contributions, crispValue) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const padding = 40;

        ctx.clearRect(0, 0, width, height);

        const variable = engine.outputVariables[variableName];
        if (!variable) return;

        const [xMin, xMax] = variable.universe;

        // Dibujar ejes
        this.drawAxes(ctx, width, height, padding, `${variable.name} (${variable.unit})`, 'μ', variable.universe);

        // Dibujar área agregada
        const resolution = 100;
        const step = (xMax - xMin) / resolution;

        ctx.beginPath();
        ctx.moveTo(padding, height - padding);

        for (let i = 0; i <= resolution; i++) {
            const x = xMin + i * step;
            const canvasX = padding + (i / resolution) * (width - 2 * padding);

            let maxMembership = 0;

            for (const contribution of contributions) {
                const membership = engine.getMembership(x, contribution.params);
                const clipped = Math.min(membership, contribution.strength);
                maxMembership = Math.max(maxMembership, clipped);
            }

            const y = height - padding - maxMembership * (height - 2 * padding);
            ctx.lineTo(canvasX, y);
        }

        ctx.lineTo(width - padding, height - padding);
        ctx.closePath();

        // Gradiente para el área
        const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
        gradient.addColorStop(0, 'rgba(0, 212, 255, 0.4)');
        gradient.addColorStop(1, 'rgba(0, 212, 255, 0.1)');
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Línea del centroide
        if (crispValue !== undefined) {
            const centroidX = padding + ((crispValue - xMin) / (xMax - xMin)) * (width - 2 * padding);

            ctx.strokeStyle = '#ff6b6b';
            ctx.lineWidth = 3;
            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.moveTo(centroidX, padding);
            ctx.lineTo(centroidX, height - padding);
            ctx.stroke();

            // Etiqueta del centroide
            ctx.fillStyle = '#ff6b6b';
            ctx.font = 'bold 14px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`${Math.round(crispValue)} ${variable.unit}`, centroidX, padding - 10);

            // Marcador triangular
            ctx.beginPath();
            ctx.moveTo(centroidX, height - padding);
            ctx.lineTo(centroidX - 8, height - padding + 12);
            ctx.lineTo(centroidX + 8, height - padding + 12);
            ctx.closePath();
            ctx.fill();
        }
    }
}

// Exportar
window.FuzzyCharts = FuzzyCharts;

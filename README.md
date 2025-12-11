# 🧺 Lavadora Inteligente con Lógica Difusa

[![CI - Fuzzy Washer](https://github.com/YOUR_USERNAME/fuzzy-washing-machine/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/fuzzy-washing-machine/actions/workflows/ci.yml)
[![GitHub Pages](https://img.shields.io/badge/demo-live-brightgreen)](https://YOUR_USERNAME.github.io/fuzzy-washing-machine/)

> 🎓 **Proyecto Pedagógico** - Simulador educativo de una lavadora inteligente controlada mediante lógica difusa.

![Demo de la aplicación](docs/demo-preview.png)

## ✨ Características

### 🧠 Motor de Lógica Difusa
- **Variables de Entrada**: Nivel de suciedad, cantidad de ropa, tipo de tela
- **Variables de Salida**: Duración, intensidad del ciclo, cantidad de agua
- **27 reglas difusas** cubriendo todas las combinaciones
- Método de inferencia **Mamdani** con defuzzificación por **centroide**

### 🎨 Interfaz Visual Premium
- Tema oscuro con efectos **glassmorphism**
- Sliders interactivos con actualización en tiempo real
- Gráficos **Canvas** de funciones de pertenencia
- Animación realista del ciclo de lavado

### 📚 Contenido Pedagógico
- Modal educativo con explicaciones detalladas
- **5 escenarios prácticos** interactivos
- Visualización de reglas activadas en tiempo real
- Glosario de términos de lógica difusa

## 🚀 Demo en Vivo

👉 **[Ver Demo](https://YOUR_USERNAME.github.io/fuzzy-washing-machine/)**

## 📁 Estructura del Proyecto

```
fuzzy-washing-machine/
├── index.html              # Página principal
├── styles.css              # Estilos CSS (800+ líneas)
├── js/
│   ├── fuzzy-engine.js     # Motor de lógica difusa
│   ├── charts.js           # Visualizaciones Canvas
│   ├── animations.js       # Animaciones de lavadora
│   ├── pedagogical-content.js  # Contenido educativo
│   └── app.js              # Controlador principal
├── .github/
│   └── workflows/
│       └── ci.yml          # Pipeline CI/CD
├── .gitignore
├── .htmlhintrc             # Configuración de linting HTML
└── README.md
```

## 🛠️ Instalación Local

Este proyecto no requiere instalación ni dependencias. Simplemente:

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/YOUR_USERNAME/fuzzy-washing-machine.git
   cd fuzzy-washing-machine
   ```

2. **Abre el archivo en tu navegador**
   ```bash
   # En Windows
   start index.html
   
   # En macOS
   open index.html
   
   # En Linux
   xdg-open index.html
   ```

O simplemente haz doble clic en `index.html`.

## 🎯 Cómo Usar

1. **Ajusta las Variables de Entrada**
   - Nivel de Suciedad (0-100%)
   - Cantidad de Ropa (0-10 kg)
   - Tipo de Tela (delicada a pesada)

2. **Observa los Resultados**
   - Las funciones de pertenencia se actualizan en tiempo real
   - Las reglas difusas activadas se muestran dinámicamente
   - Los valores de salida se calculan automáticamente

3. **Experimenta con Escenarios**
   - Haz clic en los escenarios predefinidos
   - Observa cómo cambian los parámetros

4. **Simula el Ciclo de Lavado**
   - Haz clic en "Iniciar Ciclo"
   - Observa la animación del tambor

5. **Aprende Lógica Difusa**
   - Haz clic en "Aprender Lógica Difusa"
   - Explora las pestañas educativas

## 🧪 Conceptos de Lógica Difusa

### ¿Qué es la Lógica Difusa?
La lógica difusa permite trabajar con valores intermedios entre "verdadero" y "falso", 
representando mejor la forma en que los humanos razonamos.

### Proceso de Control Difuso
1. **Fuzzificación**: Convertir valores numéricos en grados de pertenencia
2. **Inferencia**: Aplicar reglas tipo "SI...ENTONCES..."
3. **Agregación**: Combinar resultados de todas las reglas
4. **Defuzzificación**: Obtener un valor numérico final

## 🔧 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con variables CSS
- **JavaScript ES6+** - Lógica y visualizaciones
- **Canvas API** - Gráficos de funciones de pertenencia
- **GitHub Actions** - CI/CD automatizado
- **GitHub Pages** - Hosting gratuito

## 📊 CI/CD Pipeline

El proyecto incluye un pipeline automatizado que:

- ✅ Valida sintaxis HTML, CSS y JavaScript
- 📦 Genera artefactos de build
- 🚀 Despliega automáticamente a GitHub Pages

## 🤝 Contribuir

Las contribuciones son bienvenidas. Para cambios importantes:

1. Haz fork del repositorio
2. Crea una rama (`git checkout -b feature/nueva-característica`)
3. Realiza tus cambios
4. Haz commit (`git commit -m 'Agregar nueva característica'`)
5. Haz push a la rama (`git push origin feature/nueva-característica`)
6. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

Creado como proyecto pedagógico para demostrar los conceptos de lógica difusa en sistemas de control.

---

<p align="center">
  <strong>🧺 FuzzyWash</strong> - Sistema de Control Difuso
  <br>
  <em>Proyecto Pedagógico de Ingeniería</em>
</p>

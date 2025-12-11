# 🔧 Guía de Configuración de Git y GitHub

> **Guía paso a paso** para subir el proyecto a GitHub y configurar CI/CD.

---

## 📋 Pre-requisitos

- [ ] Git instalado ([Descargar Git](https://git-scm.com/download/win))
- [ ] Cuenta de GitHub
- [ ] Git Bash (incluido con Git para Windows)

---

## 🚀 Paso 1: Crear Repositorio en GitHub

### Opción A: Crear desde la Web
1. Ve a [github.com/new](https://github.com/new)
2. Nombre del repositorio: `fuzzy-washing-machine`
3. Descripción: `🧺 Simulador pedagógico de lavadora con lógica difusa`
4. Visibilidad: **Public**
5. ⚠️ **NO marcar** "Add a README file"
6. ⚠️ **NO seleccionar** .gitignore ni License
7. Clic en **Create repository**

### Opción B: Usar GitHub CLI
```bash
gh repo create fuzzy-washing-machine --public --description "🧺 Simulador pedagógico de lavadora con lógica difusa"
```

---

## 🔑 Paso 2: Configurar Autenticación

### Opción A: SSH (Recomendado)

#### 2.1 Verificar si ya tienes una clave SSH
```bash
ls -la ~/.ssh
```

#### 2.2 Generar nueva clave SSH (si no existe)
```bash
ssh-keygen -t ed25519 -C "tu-email@ejemplo.com"
```
- Presiona Enter para aceptar la ubicación por defecto
- Ingresa una contraseña segura (opcional pero recomendado)

#### 2.3 Iniciar el agente SSH
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

#### 2.4 Copiar la clave pública
```bash
cat ~/.ssh/id_ed25519.pub
```
Copia todo el contenido que aparece.

#### 2.5 Agregar clave a GitHub
1. Ve a [GitHub → Settings → SSH Keys](https://github.com/settings/keys)
2. Clic en **New SSH key**
3. Título: `Mi laptop` (o nombre descriptivo)
4. Tipo: **Authentication Key**
5. Pega la clave copiada
6. Clic en **Add SSH key**

#### 2.6 Verificar conexión
```bash
ssh -T git@github.com
```
Deberías ver: `Hi username! You've successfully authenticated...`

---

### Opción B: HTTPS con Token

#### 2.1 Generar Personal Access Token
1. Ve a [GitHub → Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens)
2. Clic en **Generate new token (classic)**
3. Nombre: `Git local`
4. Expiración: 90 días (o el que prefieras)
5. Permisos: ✅ `repo` (marcar todos los sub-permisos)
6. Clic en **Generate token**
7. ⚠️ **¡COPIA EL TOKEN AHORA!** No lo verás de nuevo.

#### 2.2 Configurar credenciales en Windows
```bash
git config --global credential.helper manager
```

---

## ⚙️ Paso 3: Configurar Git (Primera vez)

```bash
# Configurar tu nombre
git config --global user.name "Tu Nombre"

# Configurar tu email (debe coincidir con GitHub)
git config --global user.email "tu-email@ejemplo.com"

# Configurar rama principal como 'main'
git config --global init.defaultBranch main

# Verificar configuración
git config --global --list
```

---

## 📦 Paso 4: Inicializar y Subir el Proyecto

### 4.1 Navegar al proyecto
```bash
cd /c/antip/fuzzy-washing-machine
```

### 4.2 Inicializar repositorio Git
```bash
git init
```

### 4.3 Verificar estado
```bash
git status
```

### 4.4 Agregar todos los archivos
```bash
git add .
```

### 4.5 Verificar archivos en staging
```bash
git status
```

### 4.6 Primer commit
```bash
git commit -m "🎉 Initial commit: Fuzzy Washing Machine Project

- Add fuzzy logic engine with Mamdani inference
- Add interactive web interface with glassmorphism design
- Add washing machine animation
- Add pedagogical content and scenarios
- Add CI/CD pipeline with GitHub Actions
- Add GitHub Pages deployment"
```

### 4.7 Renombrar rama a main (si es necesario)
```bash
git branch -M main
```

### 4.8 Conectar con repositorio remoto

#### Con SSH:
```bash
git remote add origin git@github.com:TU_USUARIO/fuzzy-washing-machine.git
```

#### Con HTTPS:
```bash
git remote add origin https://github.com/TU_USUARIO/fuzzy-washing-machine.git
```

### 4.9 Verificar conexión remota
```bash
git remote -v
```

### 4.10 Subir a GitHub
```bash
git push -u origin main
```

---

## ✅ Paso 5: Verificar en GitHub

1. Ve a tu repositorio: `https://github.com/TU_USUARIO/fuzzy-washing-machine`
2. Verifica que todos los archivos estén presentes
3. El README.md debería mostrarse automáticamente

---

## 🔄 Paso 6: Habilitar GitHub Pages

1. En tu repositorio, ve a **Settings**
2. En el menú lateral, clic en **Pages**
3. Source: **GitHub Actions**
4. El workflow desplegará automáticamente en el próximo push

### Verificar despliegue
1. Ve a la pestaña **Actions** en tu repositorio
2. Deberías ver el workflow "CI - Fuzzy Washer" ejecutándose
3. Una vez completado, tu sitio estará en:
   ```
   https://TU_USUARIO.github.io/fuzzy-washing-machine/
   ```

---

## 🛠️ Comandos Git Útiles

### Ver estado actual
```bash
git status
```

### Ver historial de commits
```bash
git log --oneline -10
```

### Hacer cambios y subirlos
```bash
git add .
git commit -m "Descripción del cambio"
git push
```

### Crear una rama nueva
```bash
git checkout -b feature/nueva-caracteristica
```

### Volver a main
```bash
git checkout main
```

### Actualizar desde GitHub
```bash
git pull origin main
```

---

## 🔒 Seguridad

> [!CAUTION]
> **Nunca** compartas tus claves SSH privadas ni tokens de acceso.

> [!WARNING]
> Si accidentalmente subes credenciales, **revoca inmediatamente** el token/clave y genera uno nuevo.

### Archivos que NUNCA deben subirse:
- `.env` con credenciales
- Claves privadas SSH (`id_ed25519`, `id_rsa`)
- Tokens de API
- Contraseñas

---

## 🆘 Solución de Problemas

### Error: "Permission denied (publickey)"
```bash
# Verificar que el agente SSH está corriendo
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Verificar conexión
ssh -T git@github.com
```

### Error: "remote origin already exists"
```bash
# Eliminar el remoto actual
git remote remove origin

# Agregar el nuevo
git remote add origin git@github.com:TU_USUARIO/fuzzy-washing-machine.git
```

### Error: "failed to push some refs"
```bash
# Si el repositorio remoto tiene archivos que no tienes localmente
git pull origin main --allow-unrelated-histories
git push origin main
```

### Error: "fatal: not a git repository"
```bash
# Asegúrate de estar en la carpeta correcta
cd /c/antip/fuzzy-washing-machine

# Inicializar Git
git init
```

---

## 📊 Estructura Final del Proyecto

```
fuzzy-washing-machine/
├── .git/                   # Directorio de Git (oculto)
├── .github/
│   └── workflows/
│       └── ci.yml          # Pipeline CI/CD
├── js/
│   ├── fuzzy-engine.js     # Motor de lógica difusa
│   ├── charts.js           # Visualizaciones
│   ├── animations.js       # Animaciones
│   ├── pedagogical-content.js
│   └── app.js              # Controlador principal
├── .gitignore              # Archivos a ignorar
├── .htmlhintrc             # Config de linting HTML
├── index.html              # Página principal
├── styles.css              # Estilos CSS
├── LICENSE                 # Licencia MIT
└── README.md               # Documentación
```

---

## ✨ ¡Listo!

Tu proyecto ahora está:
- ✅ Versionado con Git
- ✅ Respaldado en GitHub
- ✅ Con CI/CD automatizado
- ✅ Desplegado en GitHub Pages

---

<p align="center">
  <strong>🎓 Proyecto Pedagógico de Lógica Difusa</strong>
</p>

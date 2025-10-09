# 🖥️ Cómo Visualizar el Proyecto Localmente

## Opción 1: Abrir directamente en el navegador (Más Fácil)

1. **Navega a la carpeta:**
   ```
   c:\Users\diego\OneDrive\Desktop\IHC
   ```

2. **Haz doble clic en `index.html`**
   - Se abrirá en tu navegador predeterminado
   - ✅ **Listo!** Ya puedes ver tu sitio

3. **Para refrescar los cambios:**
   - Guarda los archivos que modifiques
   - Presiona `F5` o `Ctrl + R` en el navegador

### ⚠️ Limitación:
- Algunas funciones avanzadas pueden no funcionar (CORS, fetch, etc.)
- Para este proyecto simple, funciona perfectamente

---

## Opción 2: Usar Live Server en VS Code (Recomendado)

### Instalación:

1. **Abre VS Code**

2. **Instala la extensión "Live Server":**
   - Presiona `Ctrl + Shift + X` (abre extensiones)
   - Busca: `Live Server`
   - Click en "Install" en la extensión de **Ritwick Dey**

### Uso:

1. **Abre la carpeta del proyecto en VS Code:**
   - `File` → `Open Folder`
   - Selecciona: `c:\Users\diego\OneDrive\Desktop\IHC`

2. **Inicia Live Server:**
   - Click derecho en `index.html`
   - Selecciona: `Open with Live Server`
   
   **O simplemente:**
   - Click en el botón "Go Live" en la barra inferior de VS Code

3. **Se abrirá automáticamente en:**
   ```
   http://127.0.0.1:5500/index.html
   ```

### ✅ Ventajas:
- 🔄 **Recarga automática**: Los cambios se reflejan al instante
- 🚀 **Servidor local real**: Simula un hosting real
- 🐛 **Mejor para debug**: Herramientas de desarrollador funcionan mejor

---

## Opción 3: Usar Python (Si tienes Python instalado)

### Con Python 3:

1. **Abre la terminal en la carpeta del proyecto:**
   ```bash
   cd c:\Users\diego\OneDrive\Desktop\IHC
   ```

2. **Inicia el servidor:**
   ```bash
   python -m http.server 8000
   ```

3. **Abre tu navegador y visita:**
   ```
   http://localhost:8000
   ```

### Con Python 2 (raro, pero por si acaso):
```bash
python -m SimpleHTTPServer 8000
```

---

## Opción 4: Usar Node.js (Si tienes Node instalado)

### Método rápido con npx:

1. **Abre la terminal en la carpeta:**
   ```bash
   cd c:\Users\diego\OneDrive\Desktop\IHC
   ```

2. **Ejecuta:**
   ```bash
   npx http-server
   ```

3. **Abre:**
   ```
   http://localhost:8080
   ```

### Método con instalación global:
```bash
npm install -g http-server
http-server
```

---

## 🎨 Workflow Recomendado para Desarrollo


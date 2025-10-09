# 🚀 Guía de Despliegue en GitHub Pages

## ✅ Requisitos Previos

- [ ] Tener una cuenta en [GitHub](https://github.com)
- [ ] Tener [Git](https://git-scm.com/) instalado (o usar GitHub Desktop)

## 📝 Pasos para Desplegar

### Método 1: Usando Git (Línea de comandos)

1. **Abre la terminal en la carpeta del proyecto:**
   ```bash
   cd c:\Users\diego\OneDrive\Desktop\IHC
   ```

2. **Inicializa el repositorio Git:**
   ```bash
   git init
   ```

3. **Agrega todos los archivos:**
   ```bash
   git add .
   ```

4. **Haz el primer commit:**
   ```bash
   git commit -m "Initial commit: La Noche del Huerto"
   ```

5. **Cambia la rama a main:**
   ```bash
   git branch -M main
   ```

6. **Crea un nuevo repositorio en GitHub:**
   - Ve a https://github.com/new
   - Nombre sugerido: `la-noche-del-huerto`
   - No inicialices con README (ya tienes uno)
   - Click en "Create repository"

7. **Conecta tu repositorio local con GitHub:**
   ```bash
   git remote add origin https://github.com/TU_USUARIO/la-noche-del-huerto.git
   ```

8. **Sube tu código:**
   ```bash
   git push -u origin main
   ```

9. **Activa GitHub Pages:**
   - Ve a tu repositorio en GitHub
   - `Settings` → `Pages`
   - Source: `main` branch
   - Folder: `/ (root)`
   - Click `Save`

10. **¡Espera 1-2 minutos y visita tu sitio!**
    ```
    https://TU_USUARIO.github.io/la-noche-del-huerto/
    ```

---

### Método 2: Usando GitHub Desktop (Recomendado para principiantes)

1. **Descarga e instala [GitHub Desktop](https://desktop.github.com/)**

2. **Abre GitHub Desktop y haz login**

3. **Agrega tu repositorio:**
   - `File` → `Add Local Repository`
   - Navega a: `c:\Users\diego\OneDrive\Desktop\IHC`
   - Click `Add Repository`

4. **Si aparece un error "not a Git repository":**
   - Click en `Create a repository instead`
   - Name: `la-noche-del-huerto`
   - Click `Create Repository`

5. **Publica tu repositorio:**
   - Click en `Publish repository`
   - Desactiva "Keep this code private" si quieres que sea público
   - Click `Publish Repository`

6. **Activa GitHub Pages:**
   - Abre tu navegador y ve a tu repositorio
   - `Settings` → `Pages`
   - Source: `main` branch
   - Click `Save`

7. **¡Listo! Tu sitio estará disponible en:**
   ```
   https://TU_USUARIO.github.io/la-noche-del-huerto/
   ```

---

## 🔄 Actualizar tu sitio

Cada vez que hagas cambios:

### Con Git:
```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

### Con GitHub Desktop:
1. Los cambios aparecerán automáticamente
2. Escribe un mensaje de commit
3. Click en `Commit to main`
4. Click en `Push origin`

Los cambios se reflejarán en tu sitio en 1-2 minutos.

---

## 🎨 Personalización del Dominio (Opcional)

Si tienes un dominio propio:

1. Crea un archivo `CNAME` en la raíz del proyecto:
   ```
   tudominio.com
   ```

2. Configura los DNS de tu dominio:
   - Tipo: `A`
   - Host: `@`
   - Valor: 
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`

3. Espera hasta 24 horas para la propagación DNS

---

## ❓ Solución de Problemas

### El sitio no carga:
- ✅ Verifica que GitHub Pages esté activado
- ✅ Espera 1-2 minutos después de hacer push
- ✅ Verifica que el archivo se llame `index.html` (minúsculas)

### Los estilos no se cargan:
- ✅ Verifica las rutas en `index.html`: deben ser relativas (`css/styles.css`)
- ✅ Revisa la consola del navegador (F12) para errores

### Error 404:
- ✅ Asegúrate de que el archivo `index.html` esté en la raíz del repositorio
- ✅ Verifica que la rama seleccionada en Pages sea `main`

---

## 📞 Soporte

Si tienes problemas:
1. Revisa la [documentación oficial](https://docs.github.com/pages)
2. Busca en [Stack Overflow](https://stackoverflow.com)
3. Contacta a tu profesor o equipo

---

¡Buena suerte con tu despliegue! 🚀

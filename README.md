# 🧮 Calculadora Gráfica

Una calculadora moderna con interfaz gráfica desarrollada con Electron, que combina funcionalidad básica y científica con un diseño elegante y fácil de usar.

## ✨ Características

### 🎯 Operaciones Básicas
- **Suma, resta, multiplicación, división**
- **Porcentaje** - Calcula el porcentaje de un número
- **Borrado inteligente** - Borrar último dígito o todo
- **Manejo de errores** - Validación de operaciones inválidas

### 🔬 Funciones Científicas
- **Raíz cuadrada** - Calcula la raíz cuadrada de un número
- **Elevar al cuadrado** - Eleva un número al cuadrado
- **Recíproco** - Calcula 1/x
- **Cambiar signo** - Invierte el signo del número

### 📚 Historial de Cálculos
- **Guardado automático** - Todos los cálculos se guardan automáticamente
- **Acceso rápido** - Haz clic en cualquier cálculo del historial para reutilizarlo
- **Persistencia** - El historial se mantiene entre sesiones
- **Límite inteligente** - Mantiene los últimos 50 cálculos

### 🎨 Interfaz Moderna
- **Diseño responsive** - Se adapta a diferentes tamaños de ventana
- **Animaciones suaves** - Transiciones elegantes entre estados
- **Temas de colores** - Gradientes modernos y atractivos
- **Iconos intuitivos** - Font Awesome para mejor UX

### ⌨️ Atajos de Teclado
- **Números (0-9)** - Ingresa números directamente
- **Operadores (+ - * /)** - Realiza operaciones básicas
- **Enter o =** - Calcula el resultado
- **Escape** - Borra todo
- **Backspace** - Borra último dígito
- **%** - Calcula porcentaje
- **Ctrl+H** - Mostrar historial
- **Ctrl+N** - Nueva calculación

## 🚀 Instalación

### Prerrequisitos
- **Node.js** 16 o superior
- **npm** o **yarn**

### Pasos de Instalación

1. **Clona o descarga el proyecto**
   ```bash
   git clone <url-del-repositorio>
   cd calculadora
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Ejecuta la aplicación**
   ```bash
   npm start
   ```

4. **Para desarrollo (con DevTools)**
   ```bash
   npm run dev
   ```

## 📦 Construir la Aplicación

### Para Windows
```bash
npm run build
```

### Para macOS
```bash
npm run build
```

### Para Linux
```bash
npm run build
```

Los archivos ejecutables se generarán en la carpeta `dist/`.

## 🎮 Cómo Usar

### Modo Básico
1. **Ingresa números** haciendo clic en los botones o usando el teclado
2. **Selecciona una operación** (+, -, ×, ÷)
3. **Ingresa el segundo número**
4. **Presiona = o Enter** para calcular

### Modo Científico
1. **Haz clic en el botón científico** (🧪)
2. **Selecciona una función científica**:
   - **√** - Raíz cuadrada
   - **x²** - Elevar al cuadrado
   - **1/x** - Recíproco
   - **±** - Cambiar signo

### Historial
1. **Haz clic en el botón de historial** (📚)
2. **Navega por tus cálculos anteriores**
3. **Haz clic en cualquier cálculo** para reutilizar el resultado
4. **Usa el botón de basura** para limpiar el historial

## 🛠️ Estructura del Proyecto

```
calculadora/
├── index.js              # Archivo principal de Electron
├── index.html            # Interfaz HTML de la calculadora
├── styles.css            # Estilos CSS modernos
├── calculator.js         # Lógica de la calculadora
├── package.json          # Configuración del proyecto
├── README.md            # Documentación
└── assets/              # Recursos (iconos, etc.)
    └── icon.png         # Icono de la aplicación
```

## 🔧 Tecnologías Utilizadas

- **Electron** - Framework para aplicaciones de escritorio
- **HTML5** - Estructura de la interfaz
- **CSS3** - Estilos modernos con gradientes y animaciones
- **JavaScript ES6+** - Lógica de la calculadora
- **Font Awesome** - Iconos de alta calidad
- **Google Fonts** - Tipografía moderna (Inter)

## 🎨 Características de Diseño

### Paleta de Colores
- **Primario**: Gradiente azul-púrpura (#667eea → #764ba2)
- **Secundario**: Azul claro (#e3f2fd)
- **Acento**: Naranja (#f57c00)
- **Científico**: Púrpura (#7b1fa2)
- **Texto**: Gris oscuro (#212529)

### Tipografía
- **Familia**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700
- **Tamaños**: Responsive y escalable

### Efectos Visuales
- **Backdrop blur** - Efecto de desenfoque moderno
- **Sombras suaves** - Profundidad visual
- **Animaciones CSS** - Transiciones fluidas
- **Hover effects** - Feedback visual inmediato

## 🔍 Funciones Detalladas

### Operaciones Matemáticas
```javascript
// Ejemplos de uso
2 + 3 = 5
10 - 4 = 6
5 × 6 = 30
15 ÷ 3 = 5
```

### Funciones Científicas
```javascript
// Raíz cuadrada
√(16) = 4

// Elevar al cuadrado
5² = 25

// Recíproco
1/4 = 0.25

// Cambiar signo
-(5) = -5
```

### Manejo de Errores
- **División por cero** - Muestra error y se recupera automáticamente
- **Raíz de número negativo** - Previene cálculos inválidos
- **Recíproco de cero** - Manejo seguro de casos especiales

## 📱 Compatibilidad

### Sistemas Operativos
- ✅ **Windows** 10/11
- ✅ **macOS** 10.14+
- ✅ **Linux** (Ubuntu, Fedora, etc.)

### Requisitos Mínimos
- **RAM**: 512 MB
- **Almacenamiento**: 100 MB
- **Resolución**: 350x500 píxeles mínimo

## 🚀 Optimizaciones

### Rendimiento
- **Cálculos optimizados** - Operaciones matemáticas eficientes
- **Memoria gestionada** - Historial limitado a 50 elementos
- **Carga rápida** - Interfaz optimizada para velocidad

### Experiencia de Usuario
- **Feedback inmediato** - Respuesta visual instantánea
- **Navegación intuitiva** - Flujo de trabajo natural
- **Accesibilidad** - Soporte para teclado completo

## 🔧 Desarrollo

### Estructura del Código
```javascript
class Calculator {
    constructor() {
        // Inicialización de variables
    }
    
    // Métodos principales
    appendNumber(number) { /* ... */ }
    chooseOperation(operation) { /* ... */ }
    compute() { /* ... */ }
    handleScientificFunction(action) { /* ... */ }
}
```

### Eventos Principales
- **Clic en botones** - Interacción con la interfaz
- **Teclado** - Atajos de teclado
- **IPC** - Comunicación con el proceso principal
- **Almacenamiento** - Persistencia de datos

## 🐛 Solución de Problemas

### Problemas Comunes

**La aplicación no inicia**
```bash
# Verifica Node.js
node --version

# Reinstala dependencias
rm -rf node_modules
npm install
```

**Errores de dependencias**
```bash
# Limpia caché de npm
npm cache clean --force

# Reinstala todo
npm install
```

**Problemas de compilación**
```bash
# Actualiza Electron
npm update electron

# Reconstruye
npm run build
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes problemas o preguntas:

1. **Revisa la documentación** - Este README contiene toda la información necesaria
2. **Verifica los logs** - Usa `npm run dev` para ver errores detallados
3. **Reporta bugs** - Crea un issue con detalles del problema

## 🎯 Roadmap

### Próximas Características
- [ ] **Modo oscuro** - Tema oscuro opcional
- [ ] **Más funciones científicas** - Trigonometría, logaritmos
- [ ] **Conversión de unidades** - Longitud, peso, temperatura
- [ ] **Gráficos** - Visualización de funciones matemáticas
- [ ] **Programación** - Modo programador con diferentes bases
- [ ] **Exportar historial** - Guardar cálculos en archivo

### Mejoras Técnicas
- [ ] **Tests unitarios** - Cobertura completa de código
- [ ] **CI/CD** - Automatización de builds
- [ ] **Auto-updater** - Actualizaciones automáticas
- [ ] **Multiidioma** - Soporte para múltiples idiomas

---

**¡Disfruta usando tu nueva calculadora gráfica! 🎉** 
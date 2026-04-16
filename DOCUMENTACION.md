# Proyecto_1 - Documentación del Portfolio

## 📖 ¿De qué va este proyecto?

Este es el **Portfolio profesional de Laura Campillo González**, una aplicación web moderna desarrollada con React + TypeScript que showcase su experiencia profesional, artículos publicados, proyectos con IA, y formación académica.

### 🎯 Objetivo
Crear una presencia digital profesional que muestre las credenciales y el trabajo de Laura como periodista especializada en contenidos digitales y aplicaciones de IA.

### 🏗️ Arquitectura del Proyecto

```
Proyecto_1/
├── src/
│   ├── App.tsx          # Componente principal con toda la UI
│   ├── main.tsx         # Punto de entrada de React
│   └── index.css        # Estilos globales + Tailwind
├── index.html           # HTML base
├── package.json         # Dependencias y scripts
├── vite.config.ts       # Configuración de Vite
├── tsconfig.json        # Configuración de TypeScript
├── .env.example         # Variables de entorno de ejemplo
└── README.md            # Documentación
```

### 🚀 Características principales

1. **Diseño Moderno**: UI con TailwindCSS, animaciones con Motion, y glassmorphism
2. **Responsive**: Adaptado para móvil, tablet y desktop
3. **Secciones**:
   - Hero con información personal
   - Experiencia profesional (65 Y MAS, El Perfil de Ocaña)
   - Artículos destacados
   - Proyectos con IA (Telefónica, Sanitas, Correos, etc.)
   - Formación académica y complementaria
   - Competencias digitales
4. **Navegación fija**: Top navigation bar con smooth scroll
5. **Integración IA**: Preparado para usar Google GenAI API

### 📦 Dependencias clave
- **react + react-dom**: Framework UI
- **vite**: Bundler
- **tailwindcss**: Styling
- **motion**: Animaciones
- **lucide-react**: Iconos
- **@google/genai**: Integración con IA

### 🔧 Cómo empezar

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Configurar variables de entorno:
   ```bash
   cp .env.example .env.local
   # Añadir tu API key de Gemini en .env.local
   ```

3. Ejecutar en desarrollo:
   ```bash
   npm run dev
   ```

4. Abrir en navegador: `http://localhost:3000`

### 🏗️ Build para producción
```bash
npm run build
npm run preview
```

### 📝 Notas importantes
- El archivo `App.tsx` contiene TODO el código de la UI (~1300 líneas)
- Usa TailwindCSS con configuración personalizada
- Necesitas una API key de Gemini para funcionalidades de IA

---

**Creado:** 14 de abril de 2026
**Versión:** 1.0.0

# Tracker Dumbbell React

Este proyecto es una migración del proyecto original `tracker_dumbbell` (HTML, CSS y JS puro) a un ecosistema moderno basado en **React**, **Vite**, **Tailwind CSS** y **shadcn/ui**.

## Prompt Original

> Revisa el proyecto tracker_dumbbell y migra el código completo a tracker_dumbbell_react. Transforma el HTML, CSS y JS vanilla en componentes de React, utilizando Tailwind CSS y librerías como shadcn/ui. Incluye la creación de un archivo README que documente el prompt original y tu respuesta. Antes de proceder, genera un plan detallado para realizar estos cambios.

## Prompt de Implementación de Accesibilidad

Neceisto que en el nav al lado de el boton empezar necesito un boton de accsibilidad el cual tenga la opcion de agrandar el tamaño de todas las letras y el color de modo claro a oscuro necesito un plan completo para esta implementacion a demas este prompt agregalo a el readme

## Solución y Ejecución

1. **Plan de Implementación**: Se generó un plan detallado (`implementation_plan.md`) para estructurar la migración, la cual fue aprobada antes de iniciar el trabajo.
2. **Inicialización**: Se creó el proyecto `tracker_dumbbell_react` usando Vite.
3. **Instalación y Configuración**: Se instaló Tailwind CSS y configuró PostCSS. Se instaló `lucide-react` para los iconos y `react-router-dom` para la navegación.
4. **Componentes UI Base**: En lugar de depender de la CLI de shadcn que a veces falla en entornos aislados, se implementaron manualmente los componentes core (Button, Card, Input, Label) usando Tailwind y el utilitario `cn`.
5. **Migración de Vistas**:
   - `index.html` → `src/pages/LandingPage.jsx`: Se migró la estructura semántica y se adaptó el carrusel utilizando el estado local de React.
   - `login.html` → `src/pages/LoginPage.jsx`: Se creó un formulario interactivo que simula el inicio de sesión y registro mediante `localStorage`.
   - `dashboard.html` → `src/pages/DashboardPage.jsx`: Se migró la lógica del tracker y el temporizador. Los datos ahora se manejan con `useState` y se sincronizan con `localStorage` de manera reactiva.
6. **Migración de Estilos**: Se sustituyó el archivo monolítico `style.css` por clases utilitarias de Tailwind en cada componente de React, logrando un código más limpio y modularizado.

## Cómo ejecutar el proyecto

```bash
cd tracker_dumbbell_react
npm install
npm run dev
```

El proyecto estará disponible en `http://localhost:5173`.

# DriveX — Premium Car Rental

> Asignatura: **Desarrollo Web**

---

## Descripción de la idea

DriveX es una aplicación web de alquiler de vehículos premium que conecta a clientes que necesitan un carro con propietarios que desean rentabilizar su flota. La plataforma ofrece una experiencia moderna e intuitiva inspirada en el diseño de Uber: fondo oscuro, tipografía limpia y una interfaz minimalista centrada en la acción. El usuario elige su rol al ingresar y accede a funcionalidades específicas según sea cliente o propietario, sin necesidad de registro ni backend.

---

## Problema que resuelve

El proceso tradicional de alquiler de vehículos suele ser lento, poco transparente y con interfaces desactualizadas. DriveX resuelve esto ofreciendo:

- **Para el cliente:** búsqueda rápida con filtros en tiempo real, información clara de cada vehículo y reserva en pocos pasos sin trámites innecesarios.
- **Para el propietario:** un panel centralizado para publicar vehículos, controlar su disponibilidad y monitorear el estado de su flota desde un solo lugar.

---

## Público objetivo

| Perfil | Descripción |
|---|---|
| **Clientes** | Personas que necesitan alquilar un vehículo de forma rápida, ya sea para viajes, negocios o uso ocasional. |
| **Propietarios** | Dueños de uno o varios vehículos que quieren generar ingresos poniéndolos en alquiler sin complicaciones. |

---

## Framework seleccionado

**Angular 21**

Seleccionado por su arquitectura robusta y escalable, su sistema de componentes standalone, el soporte nativo de Signals para manejo de estado reactivo y la integración directa con Tailwind CSS v4 desde la versión 21, lo que elimina configuración adicional y acelera el desarrollo de interfaces modernas.

---

## Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| Angular | 21.2 | Framework principal (SPA) |
| TypeScript | 5.9 | Lenguaje de programación |
| Tailwind CSS | 4.1 | Estilos y diseño responsive |

---

## Pasos de instalación y ejecución

### Requisitos previos

- Node.js `>= 20`
- npm `>= 10`
- Angular CLI `>= 21`

### 1. Clonar o descargar el proyecto

```bash
git clone <url-del-repositorio>
cd Proyecto_Angular
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar en modo desarrollo

```bash
ng serve
```

La aplicación estará disponible en `http://localhost:4200`

### 4. Compilar para producción

```bash
ng build
```

Los archivos compilados se generan en la carpeta `dist/`.

---

## Estructura básica del proyecto

```
Proyecto_Angular/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── car.model.ts              # Interfaces: Car, Reservation, UserRole
│   │   ├── services/
│   │   │   ├── auth.service.ts           # Gestión de rol con localStorage y Signals
│   │   │   └── car.service.ts            # Datos mock, CRUD y filtros con Signals
│   │   ├── components/
│   │   │   ├── navbar/
│   │   │   │   └── navbar.ts             # Barra de navegación reutilizable
│   │   │   └── car-card/
│   │   │       └── car-card.ts           # Card de vehículo reutilizable
│   │   ├── pages/
│   │   │   ├── role-select/
│   │   │   │   └── role-select.ts        # Pantalla inicial: selección de rol
│   │   │   ├── cliente/
│   │   │   │   ├── cliente-list/
│   │   │   │   │   └── cliente-list.ts   # Catálogo con buscador y filtros
│   │   │   │   └── cliente-detail/
│   │   │   │       └── cliente-detail.ts # Detalle del vehículo y formulario de reserva
│   │   │   └── propietario/
│   │   │       ├── propietario-dashboard/
│   │   │       │   └── propietario-dashboard.ts  # Panel de gestión de flota
│   │   │       └── propietario-nuevo/
│   │   │           └── propietario-nuevo.ts       # Formulario para publicar vehículo
│   │   ├── app.ts                        # Componente raíz
│   │   ├── app.routes.ts                 # Definición de rutas y guards
│   │   └── app.config.ts                 # Configuración de la aplicación
│   ├── styles.css                        # Estilos globales + Tailwind
│   ├── index.html                        # HTML base
│   └── main.ts                           # Punto de entrada
├── public/
│   └── favicon.ico
├── angular.json                          # Configuración de Angular CLI
├── package.json                          # Dependencias del proyecto
├── tsconfig.json                         # Configuración de TypeScript
└── README.md
```

## Características principales

- **Sin backend:** toda la lógica opera con datos mock en memoria y el rol se persiste en `localStorage`.
- **Lazy loading:** cada página se carga bajo demanda con `loadComponent`, optimizando el bundle inicial.
- **Route guards:** protegen las rutas de cliente y propietario, redirigiendo a `/` si no hay rol activo.
- **Signals:** estado reactivo nativo de Angular 21 en servicios y componentes, sin dependencia de RxJS.
- **Diseño responsive:** layouts adaptados para móvil, tablet y desktop usando los breakpoints de Tailwind.
- **Standalone Components:** arquitectura moderna sin `NgModule`.

---
## Capturas de pantalla

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)


*Diego Párraga, proyecto desarrollado para la asignatura de Desarrollo Web — 2025*

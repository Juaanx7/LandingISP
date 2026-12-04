# VelocNet — Landing page de servicios de Internet

Landing page para una empresa ficticia de servicios de Internet, desarrollada como proyecto de portfolio para mostrar mis habilidades de desarrollo frontend.

La propuesta presenta planes, beneficios y cobertura mediante una interfaz responsive con animaciones de entrada.

**[Ver demo →](https://landingisp.onrender.com)**

<img width="2514" height="1099" alt="Captura de pantalla 2026-12-03 213054" src="https://github.com/user-attachments/assets/69833095-ae03-4805-b5ae-8b14d1270b5d" />


## Objetivo

Construir una página comercial que permita entender la propuesta del servicio, comparar planes y encontrar las llamadas a la acción.

Mi experiencia como técnico en el área de Internet me sirvió como contexto para elegir la temática del proyecto.

## Características

- Presentación principal del servicio.
- Sección de beneficios.
- Comparación de tres planes, con uno destacado.
- Sección de cobertura con un mapa ilustrativo.
- Llamadas a la acción.
- Diseño adaptable a distintos tamaños de pantalla.
- Animaciones de entrada al recorrer las secciones.

## Alcance

VelocNet es una empresa ficticia. Los precios, velocidades, estadísticas y datos de cobertura son ilustrativos.

El proyecto se centra en la interfaz frontend: no incluye contratación de servicios, procesamiento de pagos ni consulta real de cobertura.

Los botones comerciales forman parte de la demostración y utilizan enlaces internos. El botón de WhatsApp todavía no tiene una integración de contacto real.

## Tecnologías

- React
- JavaScript
- Vite
- SCSS
- Framer Motion
- React Icons

## Decisiones de implementación

### Organización por componentes

Cada sección está separada en un componente con sus propios estilos, facilitando su mantenimiento y modificación.

### Presentación de planes

Los planes se definen en un arreglo de datos y se renderizan mediante una estructura compartida. El plan destacado incorpora diferencias visuales para establecer una jerarquía.

### Animaciones

Framer Motion permite mostrar las secciones cuando entran en el área visible y escalonar la aparición de los planes. Las animaciones de entrada se ejecutan una sola vez por elemento.

## Ejecutar localmente

Requisitos: Node.js 22.12 o posterior y npm.

```sh
git clone https://github.com/Juaanx7/LandingISP.git
cd LandingISP
npm install
npm run dev
```

Abrir la dirección indicada por Vite en la terminal.

## Comandos disponibles

```sh
npm run dev      # Servidor de desarrollo
npm run build    # Compilación de producción
npm run preview  # Vista previa de la compilación
npm run lint     # Análisis estático con ESLint
```

La versión de producción se genera en `dist/`.

## Organización del código

Los componentes están en `src/components/`:

- `Navbar`: navegación principal.
- `Hero`: presentación del servicio.
- `Benefits`: beneficios.
- `Pricing`: planes y precios.
- `Coverage`: cobertura ilustrativa.
- `CTA`: llamadas a la acción.
- `Footer`: pie de página.

Los estilos generales y las variables compartidas están en `src/styles/`.

## Autor

**Juan Acosta**

[Portfolio](https://juan-acosta-portfolio.vercel.app/) · [GitHub](https://github.com/Juaanx7) · [LinkedIn](https://www.linkedin.com/in/juan-acosta-qui%C3%B1ones/)

[Contacto por correo](mailto:juaanx7@gmail.com)

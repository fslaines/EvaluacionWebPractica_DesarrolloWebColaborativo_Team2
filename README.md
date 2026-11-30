# TecnoShop: Sitio web y simulador de cotización

Proyecto de la evaluación práctica **Desarrollo Web Colaborativo**. Es un sitio web informativo de una tienda de tecnología con un simulador interactivo de cotización, desarrollado en equipo con Git y GitHub.

## Descripción

TecnoShop muestra un catálogo de productos con sus precios base, una tabla de descuentos por cantidad y un simulador de cotización que se ejecuta al cargar la página mediante cuadros de diálogo nativos (`prompt`, `confirm`, `alert`) y salida por consola (`console.log`).

> **Restricción técnica:** el JavaScript no manipula el DOM. Toda la interacción se hace con `prompt()`, `alert()`, `confirm()` y `console.log()`.

## Tecnologías

- HTML5 (estructura semántica)
- CSS3 (Flexbox/Grid, diseño responsivo con `@media`)
- JavaScript básico (variables, arreglos, condicionales y ciclos)
- Git y GitHub (ramas, Pull Requests y revisión entre pares)

## Estructura del proyecto

```
├── index.html
├── estilos/
│   ├── styles.css
│   └── components.css
├── script/
│   └── app.js
└── README.md
```

## Cómo ejecutarlo

1. Clona el repositorio:
   ```bash
   git clone https://github.com/fslaines/EvaluacionWebPractica_DesarrolloWebColaborativo_Team2.git
   ```
2. Abre `index.html` en el navegador.
3. Abre la consola (F12) para ver el detalle de la cotización.
4. Sigue los cuadros de diálogo del simulador.

## Equipo

| Nombre | Rol | Usuario de GitHub |
|---|---|---|
| Francisco Laines | Líder y Arquitectura HTML | fslaines |
| Gerald Astudillo | Diseño Visual y Layout CSS | GeraldAstudilloOrtega |
| Jorge Fuentes | Diseño Responsive y Componentes CSS | Jor-F |

## Flujo de trabajo

Cada integrante trabajó en su propia rama `feature/*`, con commits atómicos y un Pull Request revisado y fusionado por un compañero distinto.

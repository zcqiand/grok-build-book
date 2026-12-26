# Grok Build de los fundamentos a la práctica de proyectos - Listados de código

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | Español

## Sobre este libro

Grok Build es el agente de codificación con IA que antes se llamaba Cursor: en junio de 2026 xAI adquirió Anysphere (según Reuters) y el 11 de agosto de 2026 Cursor pasó oficialmente a llamarse Grok Build (anuncio en grok.com). Su superficie de capacidades —Agents Window de escritorio y grok CLI como dos formas, Plan Mode y cinco modos de Agent, seis tipos de personalizaciones (Rules/Skills/Plugins/Hooks/MCP/Subagents), orquestación multiagente y CI headless— se integró por completo en la pila de modelos de xAI (el modelo de código grok-code-fast-1 + la familia Grok 4). El libro describe funciones y precios siempre con el criterio de «instantánea del momento + verificación en fuentes oficiales» (la línea base de este repositorio es una instantánea a diciembre de 2026); las herramientas están en plena deriva durante el cambio de marca, por lo que el libro enseña también al lector a verificar por sí mismo las fuentes oficiales.

El libro se dirige a desarrolladores con nociones de programación que quieren dominar de forma sistemática los agentes de codificación con IA: usuarios actuales de Cursor (que tras el cambio de marca necesitan una ruta de migración y un mapa de las nuevas capacidades), ingenieros que han usado herramientas como Copilot o Claude Code y quieren profundizar en una de ellas, y responsables técnicos que desean incorporar Grok Build al flujo de trabajo de su equipo. No enseña a programar desde cero y presupone que el lector maneja la línea de comandos y Git a nivel básico.

El libro consta de 5 volúmenes y 32 capítulos, y toma como casos prácticos dos repositorios de negocio reales de nivel de producción (una plataforma de identidad SaaS multiinquilino y un sistema de gestión de laboratorios de ingeniería civil, ambos en Next.js, con etiquetas congeladas y ejecutables). Avanza del volumen 1 (conceptos y selección), el volumen 2 (flujos de trabajo centrales) y el volumen 3 (personalización y extensión) al volumen 4 (multiagentes e ingeniería), y cierra el volumen 5 con cuatro proyectos prácticos: entrega de funciones de extremo a extremo en el repo saas, refactorización de código existente en el repo lab, corrección de errores y pruebas en ambos repos y migración de un proyecto Cursor. Tras el cambio de marca no existe oferta de libros bajo la nueva marca (medición multicanal durante la selección del tema en diciembre de 2026), y la serie existente de libros de Cursor queda desalineada por completo con la nueva marca; el libro aprovecha esa ventana con un tutorial sistemático que se puede seguir de principio a fin y, con la lista de verificación de migración del capítulo 30, traslada las configuraciones, reglas y hábitos de equipo de los usuarios actuales.

## Características del libro

- **Impulsado por proyectos reales**: cada capítulo tiene un entregable concreto y las capacidades aterrizan en proyectos ejecutables de los dos repositorios de caso o del repositorio complementario: el capítulo 14 entrega un conjunto reutilizable de archivos rules, el capítulo 24 entrega una configuración de canalización de CI con registros de ejecución reales y el capítulo 30 entrega una lista de verificación de migración. «Funciona si se sigue el libro» es el único criterio de aceptación del libro.
- **Profundización en una sola herramienta**: no es una ensalada de comparativas, sino un Grok Build que recorre desde cero hasta la ingeniería multiagente y la entrega de proyectos reales; la comparación de selección con Cursor/Claude Code sirve solo de mapa de decisión (capítulo 5), no de esqueleto del libro.
- **Linaje del cambio de marca contado tal cual**: cada hito documentado de la adquisición y el cambio de nombre cita su fuente (adquisición de junio de 2026, Reuters; cambio de nombre del 11 de agosto de 2026, anuncio oficial); el origen común de Grok Build y Cursor y sus diferencias con Claude Code se explican en los capítulos 1 y 5.
- **Ejemplos para cada uno de los seis tipos de personalización**: Rules/Skills/Plugins/Hooks/MCP/Subagents se materializan uno por uno como configuraciones ejecutables alojadas en los repositorios de caso y se complementan con una revisión línea por línea mediante Find Issues para cerrar el ciclo de calidad.
- **Ruta de migración**: el capítulo 30 realiza con los dos repositorios de caso una migración completa de Cursor→Grok Build y entrega una lista de verificación comparada de tres partes: configuración, reglas y hábitos; tras el cambio de marca no había oferta similar de guías de migración.
- **Cobertura ante la caducidad**: la información cambiante, como precios, nombres de modelos y límites de funciones, se escribe siempre con el criterio de «instantánea del momento + verificación en fuentes oficiales» y con la fecha de la instantánea marcada; el capítulo 32 convierte el archivo de instantáneas, la verificación en fuentes oficiales y la adaptación de versiones en un mecanismo ejecutable de actualización de conocimiento.

## Repositorios de ejemplo

El repositorio complementario principal del libro reúne los fragmentos de código de cada capítulo y los proyectos prácticos por capítulo (los directorios lab/chNN, cada uno ejecutable por separado); los proyectos de negocio completos están en los dos repositorios de caso, referenciados en el libro mediante etiquetas congeladas, reproducibles y bifurcables.

| Repositorio | Descripción |
| :--------- | :------------- |
| zcqiand/grok-build-book | Repositorio complementario del libro: fragmentos de código archivados por capítulo, proyectos prácticos de capítulo en lab/chNN y ejemplos de los seis tipos de personalización, con erratas |
| zcqiand/saas-identity-platform-nextjs | Plataforma de identidad SaaS multiinquilino (Next.js): los modos de Agent debutan en el volumen 2, aloja el conjunto de archivos rules del volumen 3 y es el proyecto práctico 1 de entrega de extremo a extremo del volumen 5 (el libro referencia la etiqueta v0.7.80-20261215) |
| zcqiand/lab-management-system-nextjs | Sistema de gestión de laboratorios de ingeniería civil (Next.js): Worktrees debuta en el volumen 2, es el objeto de las ejecuciones reales de CI headless del volumen 4 y el proyecto práctico 2 de refactorización de código existente del volumen 5 (el libro referencia la etiqueta v0.3.100-20261215) |

## Sobre los listados de código

Todos los listados de código del libro están recopilados en este directorio y corresponden a los bloques de título "代码清单 N-M" (Listado N-M) del manuscrito.

### Entorno de ejecución

```bash
Los dos repositorios de caso comparten la misma pila central (versiones comprobadas en el package.json de la etiqueta congelada de cada repositorio; los rangos semánticos de npm son los valores declarados en el repositorio y la fijación real sigue el lockfile del commit de la etiqueta):

| Componente | Versión (igual en ambos repositorios) |
|------|------|
| Next.js | ^15.1.0 |
| React / React DOM | ^19.0.0 |
| TypeScript | ^5.7.0 |
| Drizzle ORM / Kit | ^0.36.4 / ^0.28.1 |
| ESLint / Prettier | ^9.16+ / ^3.4.0 |

- **Diferencias de versión entre ambos repositorios**: las versiones mayores de Vitest difieren (repo saas ^2.1.0, repo lab ^4.0.0), y también Tailwind CSS (^4.3.3 vs ^4.0.0) y orval (^7.5.0 vs ^7.21.0); en los ejemplos que afectan a comandos de prueba, configuración de estilos y cadena de generación, prevalecen los valores reales de la etiqueta del repositorio anfitrión, y el texto distingue cada repositorio anfitrión.
- **Grok Build en sí**: las dos formas son Agents Window de escritorio y grok CLI, con los modelos grok-code-fast-1 y la familia Grok 4 (instantánea a diciembre de 2026); la herramienta atraviesa una iteración rápida tras el cambio de marca, por lo que los números de versión y la superficie de funciones siguen la instantánea de la documentación oficial en el momento de escribir; el libro no inventa números de versión concretos y ofrece al lector un método de verificación propia.
- **Clonar y ejecutar**: tras clonar un repositorio de caso, haga checkout de la etiqueta congelada referenciada en el libro y luego inícielo con el flujo estándar:

git clone https://github.com/zcqiand/saas-identity-platform-nextjs
cd saas-identity-platform-nextjs
git checkout v0.7.80-20261215
npm install
npm run dev        # repo saas: next dev -p 5101
npm run test       # vitest run; en el repo lab, los puertos dev/start son 5201
```

### Estructura de directorios

```
src/
├── 代码清单2-* … 代码清单32-*   # capítulos 2-32, 109 archivos de listado en total (denominados "代码清单N-M_ 描述.扩展名", es decir, ListadoN-M_ descripción.extensión)
└── extracted_code_manifest.json   # índice de todos los listados (title/lang/chapter_file/line/extracted_file/source)
```


## Recursos adicionales

- Repositorio complementario del libro: https://github.com/zcqiand/grok-build-book
- Repositorios de caso: https://github.com/zcqiand/saas-identity-platform-nextjs , https://github.com/zcqiand/lab-management-system-nextjs
- Erratas e informes de problemas: https://github.com/zcqiand/grok-build-book/issues
- Correo electrónico: 1282301776@qq.com
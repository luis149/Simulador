# AGENTS.md — Simulador educativo de CPU y RAM

## Contexto

Desarrollar un simulador web pequeño para aprender cómo una CPU ejecuta instrucciones y utiliza memoria RAM.

Fuente de verdad funcional: [DERCAS](contexto/DERCAS_Simulador_CPU_RAM.md).

Este proyecto es independiente de CacaoSmart. No copiar sus módulos, dependencias ni requisitos de infraestructura.

## Antes de implementar

1. Leer completo el DERCAS y este archivo.
2. Inspeccionar los archivos existentes sin sobrescribir trabajo del usuario.
3. Verificar Node.js, npm y Git, y su compatibilidad antes de instalar.
4. Presentar un plan breve con archivos afectados y criterios de aceptación.
5. Preguntar únicamente por decisiones que bloqueen el trabajo.

## Stack propuesto

- TypeScript con tipado estricto.
- HTML y CSS.
- Vite.
- Vitest.

No agregar backend, base de datos, Docker, autenticación, servicios externos ni frameworks sin necesidad y autorización.

## Estructura sugerida

```text
simulador-cpu-ram/
├── AGENTS.md
├── contexto/
│   └── DERCAS_Simulador_CPU_RAM.md
├── README.md
├── index.html
├── package.json
└── src/
    ├── main.ts
    ├── styles.css
    ├── simulator/
    │   ├── types.ts
    │   ├── parser.ts
    │   ├── cpu.ts
    │   └── cpu.test.ts
    └── ui/
        ├── render.ts
        └── controls.ts
```

La estructura es orientativa: evitar fragmentar innecesariamente una aplicación pequeña.

## Reglas de desarrollo

1. Trabajar en incrementos pequeños y verificables.
2. Usar nombres de código en inglés y textos de interfaz en español.
3. Mantener el motor separado del DOM y de los temporizadores.
4. Usar la misma función de paso para ejecución manual y automática.
5. Respetar los registros, límites e instrucciones definidos en DERCAS.
6. No añadir instrucciones o arquitecturas no solicitadas.
7. No utilizar eval, Function ni ejecutar código nativo del usuario.
8. Validar el programa completo antes de cargarlo.
9. Evitar any y dependencias innecesarias.
10. Mostrar errores claros sin ocultarlos ni inventar resultados.
11. No presentar el simulador como un emulador de hardware real.
12. No modificar otros proyectos para construir este.
13. No borrar archivos, publicar ni desplegar sin autorización.

## Interfaz

- Una pantalla principal sencilla.
- Editor, controles, registros y RAM claramente identificados.
- Resaltar los cambios del último paso.
- Mantener controles coherentes con el estado del simulador.
- Permitir navegación por teclado y mostrar foco visible.
- No depender únicamente del color.
- Priorizar claridad educativa sobre animaciones o efectos.

## Pruebas mínimas

- Comportamiento de cada instrucción.
- Evolución correcta de ACC, PC, IR y RAM.
- Valores y direcciones fuera de rango.
- Instrucciones desconocidas y cantidad incorrecta de argumentos.
- Programa vacío o sin HALT final.
- Aritmética módulo 256.
- Finalización y reinicio.
- Equivalencia entre ejecución manual y automática.
- Prevención de temporizadores duplicados.
- Resultado del ejemplo de DERCAS.

## Orden de trabajo

1. Modelo de estado, parser, motor y pruebas.
2. Interfaz y ejecución paso a paso.
3. Ejecución automática, pausa, accesibilidad y README.

No implementar todo en una única entrega sin validar los incrementos.

## Definición de terminado

Una tarea está terminada cuando:
- Cumple el DERCAS.
- Compila.
- Tiene pruebas pertinentes ejecutadas.
- No introduce funciones fuera del alcance.
- Documenta cómo verificar el resultado.

Al finalizar, informar brevemente:
- Cambios y archivos afectados.
- Comandos ejecutados y resultados reales.
- Limitaciones o pruebas pendientes.

Nunca afirmar que una prueba pasó si no se ejecutó.

## Primer encargo sugerido

> Lee AGENTS.md y el DERCAS completos. Inspecciona el proyecto y verifica Node.js, npm y Git antes de instalar dependencias. Implementa únicamente la primera fase: base Vite con TypeScript, modelo de estado, parser, motor de CPU/RAM y pruebas. No construyas todavía la interfaz completa. Ejecuta las pruebas y el build; informa resultados y bloqueos reales.

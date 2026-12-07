# DERCAS — Simulador educativo de CPU y RAM

**Versión:** 1.0  
**Estado:** Propuesta inicial  
**Tipo:** Aplicación web educativa

## 1. Descripción

Desarrollar un simulador sencillo que permita observar cómo una CPU ejecuta instrucciones y utiliza la memoria RAM.

El usuario podrá escribir un programa básico, ejecutarlo paso a paso o automáticamente y consultar los cambios en los registros y la memoria.

Se utilizará una arquitectura ficticia y simplificada. No se pretende reproducir un procesador comercial ni medir el consumo real de CPU o RAM del equipo.

## 2. Objetivos

- Comprender la relación entre CPU, instrucciones y memoria RAM.
- Observar los cambios producidos por cada instrucción.
- Ejecutar pequeños programas de forma visual.
- Mostrar errores con explicaciones claras.

## 3. Alcance inicial

Incluye:
- Editor de instrucciones en texto.
- CPU con registros básicos.
- Vista de memoria RAM.
- Ejecución paso a paso y automática.
- Controles para pausar y reiniciar.
- Un programa de ejemplo.

No incluye:
- Usuarios ni inicio de sesión.
- Backend ni base de datos.
- Procesos múltiples o planificación del sistema operativo.
- Memoria virtual, caché, interrupciones o pipeline.
- Compatibilidad con ensamblador real.
- Ejecución de código nativo o acceso a la memoria real del equipo.
- Guardado persistente de programas.

## 4. Tecnología propuesta

- TypeScript.
- HTML y CSS.
- Vite para desarrollo y compilación.
- Vitest para pruebas del motor.

Toda la simulación se ejecutará en el navegador. No se necesita un framework de interfaz para esta primera versión.

## 5. Modelo de simulación

### CPU

Registros visibles:
- ACC: acumulador con valores enteros entre 0 y 255.
- PC: índice de la próxima instrucción, comenzando en 0.
- IR: última instrucción ejecutada; vacío al iniciar.

Estados:
- Listo.
- Ejecutando.
- Pausado.
- Finalizado.
- Error.

### RAM

- 64 celdas con direcciones de 0 a 63.
- Cada celda contiene un entero entre 0 y 255.
- Todas las celdas comienzan en cero.
- En esta versión, solo las instrucciones modifican la RAM.

### Memoria de programa

El programa se almacena separado de la RAM de datos. Cada línea no vacía representa una instrucción.

Esta separación es una simplificación educativa y debe explicarse en la interfaz o en la ayuda.

## 6. Instrucciones disponibles

| Instrucción | Función |
|---|---|
| SET valor | Copia un valor inmediato a ACC |
| LOAD dirección | Copia una celda de RAM a ACC |
| STORE dirección | Copia ACC a una celda de RAM |
| ADD dirección | Suma a ACC el contenido de una celda |
| SUB dirección | Resta de ACC el contenido de una celda |
| HALT | Finaliza la ejecución |

Reglas:
- Los valores inmediatos admitidos son enteros de 0 a 255.
- Las direcciones admitidas son enteros de 0 a 63.
- ADD y SUB trabajan con direcciones, no con valores inmediatos.
- La aritmética utiliza módulo 256: 255 + 1 = 0 y 0 - 1 = 255.
- No hay etiquetas, saltos ni comentarios en la primera versión.
- Se aceptan instrucciones en mayúsculas o minúsculas.
- Se ignoran líneas vacías y espacios sobrantes.
- Debe existir al menos una instrucción y la última debe ser HALT.

Cada paso ejecuta una instrucción completa; no representa un ciclo de reloj real ni separa las fases de búsqueda, decodificación y ejecución.

Después de una instrucción normal, PC aumenta en uno. HALT actualiza IR y finaliza sin aumentar PC. No se permite continuar después de finalizar sin reiniciar.

## 7. Requisitos funcionales

| ID | Requisito | Criterio de aceptación |
|---|---|---|
| RF-01 | Escribir y cargar un programa | Valida todas las instrucciones antes de ejecutarlo |
| RF-02 | Mostrar registros | ACC, PC e IR reflejan el estado del motor |
| RF-03 | Mostrar la RAM | Se ven las 64 direcciones y sus valores |
| RF-04 | Ejecutar un paso | Ejecuta exactamente una instrucción |
| RF-05 | Ejecutar automáticamente | Avanza con un intervalo visual fijo |
| RF-06 | Pausar | Detiene el avance hasta una nueva acción |
| RF-07 | Reiniciar | Conserva el programa y limpia registros, RAM y errores |
| RF-08 | Resaltar cambios | Identifica el registro o celda modificados en el último paso |
| RF-09 | Informar errores | Muestra el motivo y la línea original correspondiente |
| RF-10 | Cargar un ejemplo | Permite probar el simulador sin escribir un programa |

El editor queda bloqueado durante la ejecución y mientras está pausado. Reiniciar permite volver a editar y cargar el programa.

Un programa inválido no debe sustituir el último programa cargado correctamente ni modificar la RAM.

## 8. Interfaz

Una sola pantalla con:
1. Título y aviso de simulación educativa.
2. Editor de programa.
3. Botones: Cargar, Paso, Ejecutar, Pausar y Reiniciar.
4. Panel de CPU.
5. Tabla de RAM.
6. Estado y explicación de la última instrucción.

Textos en español, botones con etiquetas claras y diseño adaptable. No depender exclusivamente del color para señalar cambios o errores.

La velocidad visual no debe presentarse como frecuencia real de CPU.

## 9. Arquitectura

Separar:
- Parser y validación de instrucciones.
- Motor de simulación.
- Control de ejecución automática.
- Presentación y controles.

El motor no debe depender del DOM ni de temporizadores. La ejecución manual y automática deben utilizar la misma operación de paso.

No interpretar las instrucciones mediante eval ni Function.

## 10. Programa de ejemplo

```text
SET 5
STORE 0
SET 3
ADD 0
STORE 1
HALT
```

Resultado esperado:
- ACC = 8.
- RAM[0] = 5.
- RAM[1] = 8.
- PC = 5.
- IR = HALT.
- Estado = Finalizado.

## 11. Requisitos de calidad

- La misma secuencia produce siempre el mismo resultado.
- No se crean varios temporizadores al pulsar Ejecutar repetidamente.
- Pausar, reiniciar, finalizar o detectar un error detiene el temporizador.
- Los errores no provocan escrituras parciales de una instrucción.
- Las entradas del usuario se presentan como texto, no como HTML.
- Las dependencias deben ser mínimas.

## 12. Fases de implementación

1. Base del proyecto, modelo de estado, parser y motor con pruebas.
2. Interfaz de CPU, RAM, editor y ejecución paso a paso.
3. Ejecución automática, pausa, resaltados y documentación.

Cada fase debe quedar verificable antes de continuar.

## 13. Criterios de entrega

- El programa de ejemplo produce el resultado documentado.
- Las seis instrucciones cuentan con pruebas.
- Se prueban direcciones inválidas, valores inválidos y programa vacío.
- Se prueban desbordamiento, resta negativa y reinicio.
- Pausar y ejecutar repetidamente no duplican la ejecución.
- La aplicación compila y puede iniciarse siguiendo el README.
- Se documentan las limitaciones educativas del modelo.

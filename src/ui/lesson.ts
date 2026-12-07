import type { CpuState } from '../simulator/cpu';
import type { Instruction } from '../simulator/parser';

export interface LessonStep {
  title: string;
  description: string;
  flow: string;
  address?: number;
}

export function instructionLabel(instruction: Instruction): string {
  const { opcode, operand } = instruction;
  switch (opcode) {
    case 'SET': return `Ponemos ${operand} en el valor de trabajo`;
    case 'STORE': return `Guardamos el valor en la casilla ${operand}`;
    case 'LOAD': return `Recuperamos el número de la casilla ${operand}`;
    case 'ADD': return `Sumamos el número de la casilla ${operand}`;
    case 'SUB': return `Restamos el número de la casilla ${operand}`;
    case 'HALT': return 'Terminamos el programa';
  }
}

export function describeStep(instruction: Instruction, before: CpuState, after: CpuState): LessonStep {
  const { opcode, operand } = instruction;
  const value = before.ram[operand];
  const title = instructionLabel(instruction);
  switch (opcode) {
    case 'SET': return { title, description: `La CPU coloca el número ${operand} en su valor de trabajo (ACC). No cambia la memoria.`,
      flow: `Número ${operand} → Valor de trabajo: ${after.acc}` };
    case 'STORE': return { title: `Guardamos el número ${before.acc}`,
      description: `La CPU copia el ${before.acc} a la casilla ${operand} de la memoria. El valor de trabajo se conserva.`,
      flow: `Valor de trabajo: ${before.acc} → Memoria, casilla ${operand}: ${after.ram[operand]}`, address: operand };
    case 'LOAD': return { title, description: `Leemos el ${value} guardado en la casilla ${operand} y lo ponemos en el valor de trabajo.`,
      flow: `Memoria, casilla ${operand}: ${value} → Valor de trabajo: ${after.acc}`, address: operand };
    case 'ADD':
    case 'SUB': {
      const operation = opcode === 'ADD' ? '+' : '−';
      const raw = opcode === 'ADD' ? before.acc + value : before.acc - value;
      return { title, description: `${before.acc} ${operation} ${value} = ${raw}.${raw !== after.acc ? ` Como solo caben valores de 0 a 255, el resultado se ajusta a ${after.acc} (módulo 256).` : ` El nuevo valor de trabajo es ${after.acc}.`}`,
        flow: `Memoria, casilla ${operand}: ${value} → CPU: ${before.acc} ${operation} ${value} → ${after.acc}`, address: operand };
    }
    case 'HALT': return { title: `Resultado: ${after.acc}. ¡Programa completado!`,
      description: 'Este es el valor final de trabajo (ACC). Los datos guardados permanecen en la memoria. Puedes reiniciar para repetir.',
      flow: `CPU detenida · Valor de trabajo final: ${after.acc}` };
  }
}

import { parseProgram } from './parser';
import type { Instruction } from './parser';

export type Status = 'ready' | 'running' | 'paused' | 'finished' | 'error';
export interface CpuState {
  acc: number;
  pc: number;
  ir: string;
  ram: number[];
  status: Status;
  explanation: string;
}

export class Cpu {
  program: Instruction[] = [];
  state: CpuState = this.initialState();

  private initialState(): CpuState {
    return { acc: 0, pc: 0, ir: '', ram: Array<number>(64).fill(0),
      status: 'ready', explanation: 'Carga un programa para comenzar.' };
  }

  load(source: string): void {
    const program = parseProgram(source);
    this.program = program;
    this.reset();
  }

  reset(): void {
    this.state = this.initialState();
    if (this.program.length) this.state.explanation = 'Programa listo. Avanza una instrucción con Paso.';
  }

  step(): void {
    const state = this.state;
    if (!this.program.length || state.status === 'finished' || state.status === 'error') return;
    const instruction = this.program[state.pc];
    if (!instruction) {
      state.status = 'error';
      state.explanation = 'No hay una instrucción válida en el contador de programa.';
      return;
    }
    const { opcode, operand, text } = instruction;
    state.ir = text;
    const value = state.ram[operand];
    switch (opcode) {
      case 'SET':
        state.acc = operand;
        state.explanation = `SET copia el valor ${operand} al acumulador ACC.`;
        break;
      case 'LOAD':
        state.acc = value;
        state.explanation = `LOAD copia RAM[${operand}] (${value}) a ACC.`;
        break;
      case 'STORE':
        state.ram[operand] = state.acc;
        state.explanation = `STORE guarda ACC (${state.acc}) en RAM[${operand}].`;
        break;
      case 'ADD':
        state.acc = (state.acc + value) % 256;
        state.explanation = `ADD suma RAM[${operand}] (${value}) a ACC, módulo 256.`;
        break;
      case 'SUB':
        state.acc = (state.acc - value + 256) % 256;
        state.explanation = `SUB resta RAM[${operand}] (${value}) de ACC, módulo 256.`;
        break;
      case 'HALT':
        state.status = 'finished';
        state.explanation = 'HALT finaliza el programa. Reinicia para volver a ejecutarlo.';
        return;
    }
    state.pc += 1;
    if (state.status !== 'running') state.status = 'paused';
  }
}

export const EXAMPLE = 'SET 5\nSTORE 0\nSET 3\nADD 0\nSTORE 1\nHALT';

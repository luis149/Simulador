export type Opcode = 'SET' | 'LOAD' | 'STORE' | 'ADD' | 'SUB' | 'HALT';

export interface Instruction {
  opcode: Opcode;
  operand: number;
  line: number;
  text: string;
}

export class ProgramError extends Error {
  constructor(message: string, public readonly line?: number) {
    super(line === undefined ? message : `Línea ${line}: ${message}`);
  }
}

export function parseProgram(source: string): Instruction[] {
  const program: Instruction[] = [];
  source.split(/\r?\n/).forEach((raw, index) => {
    const text = raw.trim().toUpperCase().replace(/\s+/g, ' ');
    if (!text) return;
    const [name, value, ...extra] = text.split(' ');
    const line = index + 1;
    if (!['SET', 'LOAD', 'STORE', 'ADD', 'SUB', 'HALT'].includes(name)) {
      throw new ProgramError(`Instrucción desconocida: ${name}.`, line);
    }
    const opcode = name as Opcode;
    if (extra.length || (opcode === 'HALT' ? value !== undefined : value === undefined)) {
      throw new ProgramError(`${opcode} requiere ${opcode === 'HALT' ? 'cero argumentos' : 'un argumento'}.`, line);
    }
    const operand = opcode === 'HALT' ? 0 : Number(value);
    const max = opcode === 'SET' ? 255 : 63;
    if (opcode !== 'HALT' && (!/^\d+$/.test(value) || !Number.isInteger(operand) || operand > max)) {
      throw new ProgramError(`${opcode === 'SET' ? 'El valor' : 'La dirección'} debe ser un entero entre 0 y ${max}.`, line);
    }
    program.push({ opcode, operand, line, text });
  });
  if (!program.length) throw new ProgramError('Escribe al menos una instrucción.');
  if (program.at(-1)!.opcode !== 'HALT') {
    throw new ProgramError('El programa debe terminar con HALT.', program.at(-1)!.line);
  }
  return program;
}

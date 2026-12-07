import type { Cpu } from './cpu';

/** Scheduling is kept outside the CPU; manual and automatic execution share step(). */
export class Runner {
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor(private readonly cpu: Cpu, private readonly onChange: () => void) {}

  step(): void {
    if (this.timer !== undefined) return;
    this.cpu.step();
    this.onChange();
  }

  run(): void {
    if (this.timer !== undefined || !this.cpu.program.length ||
      this.cpu.state.status === 'finished' || this.cpu.state.status === 'error') return;
    this.cpu.state.status = 'running';
    this.timer = setInterval(() => {
      this.cpu.step();
      if (this.cpu.state.status === 'finished' || this.cpu.state.status === 'error') this.stop();
      this.onChange();
    }, 1000);
    this.onChange();
  }

  private stop(): void {
    if (this.timer !== undefined) clearInterval(this.timer);
    this.timer = undefined;
  }

  pause(): void {
    this.stop();
    if (this.cpu.state.status === 'running') this.cpu.state.status = 'paused';
    this.onChange();
  }

  reset(): void {
    this.stop();
    this.cpu.reset();
    this.onChange();
  }

  dispose(): void {
    this.stop();
  }
}

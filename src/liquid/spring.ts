/** Damped spring, integrated in fixed substeps so it behaves the same at 60 and 120 Hz. */
export class Spring {
  value: number;
  velocity = 0;
  target: number;
  stiffness: number;
  damping: number;

  constructor(value: number, stiffness = 180, damping = 18) {
    this.stiffness = stiffness;
    this.damping = damping;
    this.value = value;
    this.target = value;
  }
  /** Jump to a value with no motion. */
  snap(value: number): void {
    this.value = value;
    this.target = value;
    this.velocity = 0;
  }
  /** Advance by `dt` seconds. Returns true while still moving. */
  step(dt: number, epsilon = 0.01): boolean {
    const n = Math.max(1, Math.ceil(dt / 0.004));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.velocity += (this.stiffness * (this.target - this.value) - this.damping * this.velocity) * h;
      this.value += this.velocity * h;
    }
    if (Math.abs(this.target - this.value) < epsilon && Math.abs(this.velocity) < epsilon * 10) {
      this.value = this.target;
      this.velocity = 0;
      return false;
    }
    return true;
  }
}

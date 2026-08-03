export function roundUp2(value: number): number {
  return Math.ceil(value * 100 - 1e-9) / 100;
}

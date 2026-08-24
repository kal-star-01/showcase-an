export const clamp = (min, value, max) => Math.max(min, Math.min(max, value));

export function mapRange(inMin, inMax, input, outMin, outMax) {
  const progress = (input - inMin) / (inMax - inMin);
  return outMin + progress * (outMax - outMin);
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

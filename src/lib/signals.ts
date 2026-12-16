export function uartFrame(byte: number) {
  return [0, ...Array.from({length: 8}, (_, i) => (byte >> i) & 1), 1];
}

export function amSample(ms: number, depth: number, carrierKHz: number) {
  const phase = 2 * Math.PI * ms;
  const envelope = 1 + depth / 100 * Math.cos(phase);
  return { envelope, signal: envelope * Math.cos(carrierKHz * phase) };
}

// Unit symbol energy. Each noise component has variance N0/2.
export function constellation(snrDb: number) {
  const sigma = Math.sqrt(0.5 * 10 ** (-snrDb / 10));
  let seed = 1937;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: 400 }, (_, i) => {
    const radius = sigma * Math.sqrt(-2 * Math.log(random()));
    const angle = 2 * Math.PI * random();
    const x = (i & 1 ? 1 : -1) * Math.SQRT1_2;
    const y = (i & 2 ? 1 : -1) * Math.SQRT1_2;
    const rx = x + radius * Math.cos(angle);
    const ry = y + radius * Math.sin(angle);
    return { rx, ry, error: x * rx < 0 || y * ry < 0 };
  });
}

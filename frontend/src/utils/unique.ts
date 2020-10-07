let idCounter = 0;
const INFINITY = 1 / 0;

export function uniqueId(prefix?: string | number): string {
  ++idCounter;
  return toString(prefix) + idCounter;
}

function toString(value): string {
  return value === null ? '' : baseToString(value);
}

function baseToString(value): string {
  if (typeof value === 'string') {
    return value;
  }
  const result = value + '';

  return result === '0' && 1 / value === -INFINITY ? '-0' : result;
}

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Deterministic 32-bit FNV-1a hash used to derive stable MA-2026-XXXX order references.
 * Always maps to the 4-digit range 1000–9999.
 */
function hashSeed(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function generateOrderReference(seed: string | number = 'maison-alba-order'): string {
  const numericSuffix = 1000 + (hashSeed(String(seed)) % 9000);
  return `MA-2026-${numericSuffix}`;
}

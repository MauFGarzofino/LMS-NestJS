import { customAlphabet } from 'nanoid';

const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const prefixSize = 5;
const suffixSize = 10;

const nanoPrefix = customAlphabet(alphabet, prefixSize);
const nanoSuffix = customAlphabet(alphabet, suffixSize);

export function generateSecureId(moduleName: string): string {
  return `${nanoPrefix()}_${moduleName.toUpperCase()}_${nanoSuffix()}`;
}

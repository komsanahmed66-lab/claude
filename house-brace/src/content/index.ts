import { ar } from './ar';
import { en } from './en';
import { fr } from './fr';
import type { Dictionary, Locale } from './types';

export const dictionaries: Record<Locale, Dictionary> = { en, ar, fr };

export * from './types';

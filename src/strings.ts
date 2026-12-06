// src/strings.ts: interface text, English and Polish. Accessible names come from here, never hard-coded. The verdict
// column reads as evidence (is the number backed by its source?), not as a score a company passed or failed.
import type { Locale, Study, Verdict } from './types';

export const strings = {
  en: {
    caption: 'Public claims from the EDZIO studies, with source, capture date and evidence',
    claim: 'Claim',
    study: 'Study',
    check: 'Check',
    source: 'Source',
    captured: 'Captured',
    verdict: 'Evidence',
    filters: 'Filter claims',
    all: 'All',
    clear: 'Clear filters',
    shown: (shown: string, total: string) => `Showing ${shown} of ${total} claims`,
    sortBy: (column: string) => `Sort by ${column}`,
    region: 'Claims, scrollable',
    empty: 'No claims to show.',
    noMatch: 'No claims match these filters.',
    loading: 'Loading claims…',
    error: 'The claims could not be loaded.',
    noSource: 'none',
    verdicts: { PASS: 'Backed', FAIL: 'Contradicted', UNKNOWN: 'No source' } satisfies Record<Verdict, string>,
    studies: {
      euro: 'RTV Euro AGD',
      s3: 'S3 Connected Health',
      zalando: 'Zalando',
      tickmill: 'Tickmill',
    } satisfies Record<Study, string>,
  },
  pl: {
    caption: 'Publiczne twierdzenia z badań EDZIO ze źródłem, datą zapisu i dowodem',
    claim: 'Twierdzenie',
    study: 'Badanie',
    check: 'Kontrola',
    source: 'Źródło',
    captured: 'Zapisano',
    verdict: 'Dowód',
    filters: 'Filtruj twierdzenia',
    all: 'Wszystkie',
    clear: 'Wyczyść filtry',
    shown: (shown: string, total: string) => `Widoczne: ${shown} z ${total}`,
    sortBy: (column: string) => `Sortuj według: ${column}`,
    region: 'Twierdzenia, przewijana lista',
    empty: 'Brak twierdzeń do pokazania.',
    noMatch: 'Żadne twierdzenie nie pasuje do tych filtrów.',
    loading: 'Wczytuję twierdzenia…',
    error: 'Nie udało się wczytać twierdzeń.',
    noSource: 'brak',
    verdicts: { PASS: 'Potwierdzone', FAIL: 'Podważone', UNKNOWN: 'Brak źródła' } satisfies Record<Verdict, string>,
    studies: {
      euro: 'RTV Euro AGD',
      s3: 'S3 Connected Health',
      zalando: 'Zalando',
      tickmill: 'Tickmill',
    } satisfies Record<Study, string>,
  },
} as const satisfies Record<Locale, unknown>;

export type Strings = (typeof strings)[Locale];

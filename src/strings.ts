// src/strings.ts: interface text, English and Polish. Accessible names come from here, never hard-coded.
import type { Locale, Verdict } from './types';

export const strings = {
  en: {
    caption: 'Public claims from the EDZIO studies, with source, date and verdict',
    claim: 'Claim',
    study: 'Study',
    check: 'Check',
    source: 'Source',
    captured: 'Captured',
    verdict: 'Verdict',
    empty: 'No claims to show.',
    verdicts: { PASS: 'Pass', FAIL: 'Fail', UNKNOWN: 'Unknown' } satisfies Record<Verdict, string>,
  },
  pl: {
    caption: 'Publiczne twierdzenia z badań EDZIO, ze źródłem, datą i werdyktem',
    claim: 'Twierdzenie',
    study: 'Badanie',
    check: 'Kontrola',
    source: 'Źródło',
    captured: 'Zapisano',
    verdict: 'Werdykt',
    empty: 'Brak twierdzeń do pokazania.',
    verdicts: { PASS: 'Spełnia', FAIL: 'Nie spełnia', UNKNOWN: 'Nieznane' } satisfies Record<Verdict, string>,
  },
} as const satisfies Record<Locale, unknown>;

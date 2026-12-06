Add `formatValue(value, unit, locale)` to `packages/ledger-format` and export it: numbers in the reader's locale
(`Intl.NumberFormat`), with the unit appended after a space when there is one; arrays joined with ", " (each item
formatted the same way); booleans as "yes"/"no" in English and "tak"/"nie" in Polish; `null` as "—" (an em dash);
strings unchanged. Don't change the package version.

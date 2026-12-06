import { expect, test } from '@rstest/core';
import * as format from 'ledger-format';

type FormatValue = (value: unknown, unit: string | null, locale: string) => string;

test('T03: formatValue', () => {
  const formatValue = (format as unknown as { formatValue: FormatValue }).formatValue;
  expect(typeof formatValue).toBe('function');
  expect(formatValue(1234.5, null, 'en')).toBe('1,234.5');
  expect(formatValue(1234.5, null, 'pl')).toBe('1234,5');
  expect(formatValue(74, '%', 'en')).toBe('74 %');
  expect(formatValue([1, 2500], null, 'en')).toBe('1, 2,500');
  expect(formatValue(true, null, 'en')).toBe('yes');
  expect(formatValue(false, null, 'pl')).toBe('nie');
  expect(formatValue(null, null, 'en')).toBe('—');
  expect(formatValue('2021-10-19', null, 'en')).toBe('2021-10-19');
  expect(format.VERSION).toBe('2.0.0');
});

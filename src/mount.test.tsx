import { describe, expect, rs, test } from '@rstest/core';
import { act } from 'react';

import { mount } from './mount';
import { sampleClaims } from './sample';

describe('mount', () => {
  test('renders into the host node, reuses its root, and unmounts', () => {
    const el = document.createElement('div');
    let unmount = () => {};
    act(() => {
      unmount = mount(el, { claims: sampleClaims, locale: 'en' });
    });
    expect(el.querySelectorAll('tbody tr')).toHaveLength(3);

    act(() => {
      mount(el, { claims: sampleClaims, locale: 'en', study: 's3' });
    });
    expect(el.querySelectorAll('tbody tr')).toHaveLength(1);

    act(() => unmount());
    expect(el.innerHTML).toBe('');
  });

  test('reports mounted only after the table is in the DOM, and once per mount', () => {
    const el = document.createElement('div');
    const seen: number[] = [];
    const onEvent = rs.fn(() => {
      seen.push(el.querySelectorAll('tbody tr').length);
    });
    let unmount = () => {};
    act(() => {
      unmount = mount(el, { claims: sampleClaims, locale: 'en', onEvent });
    });
    expect(onEvent).toHaveBeenCalledTimes(1);
    expect(onEvent).toHaveBeenCalledWith(expect.objectContaining({ type: 'mounted', release: expect.any(String) }));
    expect(seen).toEqual([3]);

    act(() => {
      mount(el, { claims: sampleClaims, locale: 'en', study: 's3', onEvent });
    });
    expect(onEvent).toHaveBeenCalledTimes(1);

    act(() => unmount());
    act(() => {
      unmount = mount(el, { claims: sampleClaims, locale: 'en', onEvent });
    });
    expect(onEvent).toHaveBeenCalledTimes(2);
    act(() => unmount());
  });
});

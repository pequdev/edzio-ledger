import { describe, expect, rs, test } from '@rstest/core';
import { act } from 'react';

import { mount } from './mount';
import { sampleClaims } from './sample';

describe('mount', () => {
  test('renders into the host node, reuses its root, and unmounts', () => {
    const el = document.createElement('div');
    const onEvent = rs.fn();
    let unmount = () => {};
    act(() => {
      unmount = mount(el, { claims: sampleClaims, locale: 'en', onEvent });
    });
    expect(el.querySelectorAll('tbody tr')).toHaveLength(3);
    expect(onEvent).toHaveBeenCalledWith(expect.objectContaining({ type: 'mounted' }));

    act(() => {
      mount(el, { claims: sampleClaims, locale: 'en', study: 's3' });
    });
    expect(el.querySelectorAll('tbody tr')).toHaveLength(1);

    act(() => unmount());
    expect(el.innerHTML).toBe('');
  });
});

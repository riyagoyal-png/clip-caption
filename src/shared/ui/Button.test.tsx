import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';

import { Button } from '@/shared/ui/Button';

describe('Button', () => {
  it('renders accessible label, handles click, and respects disabled state', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    const { rerender, container } = render(
      <Button variant="primary" onClick={handleClick}>
        Choose file
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Choose file' });
    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);

    const axeResults = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(axeResults.violations).toHaveLength(0);

    rerender(
      <Button variant="primary" disabled onClick={handleClick}>
        Choose file
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Choose file' })).toBeDisabled();
  });
});

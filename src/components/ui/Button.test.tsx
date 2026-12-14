import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('memanggil onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Mulai</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Mulai' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('disabled: tidak bisa diklik dan tidak bisa difokuskan', async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Mulai</Button>);
    const button = screen.getByRole('button', { name: 'Mulai' });
    await userEvent.click(button);
    await userEvent.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(button).not.toHaveFocus();
  });

  it('softDisabled: aria-disabled, tetap fokus, onClick diganti onSoftDisabledClick', async () => {
    const onClick = vi.fn();
    const onSoft = vi.fn();
    render(
      <Button softDisabled onClick={onClick} onSoftDisabledClick={onSoft}>
        Lanjut
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Lanjut' });
    expect(button).toHaveAttribute('aria-disabled', 'true');
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.click(button);
    await userEvent.keyboard('{Enter}');
    expect(onClick).not.toHaveBeenCalled();
    expect(onSoft).toHaveBeenCalledTimes(2);
  });

  it('bertipe button agar tidak mengirim form secara tidak sengaja', () => {
    render(<Button>Ok</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
});

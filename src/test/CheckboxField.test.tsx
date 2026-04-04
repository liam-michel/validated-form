import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { ValidatedForm } from '../ValidatedForm';
import { CheckboxField } from '../fields/CheckboxField';

const schema = z.object({
  agree: z.boolean().refine((v) => v === true, 'You must agree'),
});

function renderField(props: Partial<Parameters<typeof CheckboxField<typeof schema>>[0]> = {}) {
  return render(
    <ValidatedForm schema={schema} onSubmit={async () => {}} defaultValues={{ agree: false }}>
      <CheckboxField<typeof schema> name="agree" label="I agree" {...props} />
    </ValidatedForm>,
  );
}

describe('CheckboxField', () => {
  it('renders with label', () => {
    renderField();
    expect(screen.getByLabelText('I agree')).toBeInTheDocument();
  });

  it('renders unchecked by default', () => {
    renderField();
    expect(screen.getByRole('checkbox')).toHaveAttribute('data-state', 'unchecked');
  });

  it('toggles on click', async () => {
    const user = userEvent.setup();
    renderField();

    await user.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).toHaveAttribute('data-state', 'checked');
  });

  it('submits with checked value', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();

    render(
      <ValidatedForm schema={schema} onSubmit={onSubmit} defaultValues={{ agree: false }}>
        <CheckboxField<typeof schema> name="agree" label="I agree" />
      </ValidatedForm>,
    );

    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ agree: true });
    });
  });

  it('shows validation error when not checked', async () => {
    const user = userEvent.setup();
    renderField();

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText('You must agree')).toBeInTheDocument();
    });
  });

  it('renders description', () => {
    renderField({ description: 'Please agree to terms' });
    expect(screen.getByText('Please agree to terms')).toBeInTheDocument();
  });

  it('renders as disabled', () => {
    renderField({ disabled: true });
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });
});

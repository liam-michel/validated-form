import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { ValidatedForm } from '../ValidatedForm';
import { NumberField } from '../fields/NumberField';

const schema = z.object({
  age: z.number().min(1, 'Age is required').max(150, 'Invalid age'),
});

function renderField(props: Partial<Parameters<typeof NumberField<typeof schema>>[0]> = {}) {
  return render(
    <ValidatedForm schema={schema} onSubmit={async () => {}}>
      <NumberField<typeof schema> name="age" label="Age" {...props} />
    </ValidatedForm>,
  );
}

describe('NumberField', () => {
  it('renders with label', () => {
    renderField();
    expect(screen.getByLabelText('Age')).toBeInTheDocument();
  });

  it('renders as type number', () => {
    renderField();
    expect(screen.getByLabelText('Age')).toHaveAttribute('type', 'number');
  });

  it('renders placeholder', () => {
    renderField({ placeholder: 'Enter age' });
    expect(screen.getByPlaceholderText('Enter age')).toBeInTheDocument();
  });

  it('renders description', () => {
    renderField({ description: 'Your age in years' });
    expect(screen.getByText('Your age in years')).toBeInTheDocument();
  });

  it('renders as disabled', () => {
    renderField({ disabled: true });
    expect(screen.getByLabelText('Age')).toBeDisabled();
  });

  it('accepts numeric input', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();

    render(
      <ValidatedForm schema={schema} onSubmit={onSubmit}>
        <NumberField<typeof schema> name="age" label="Age" />
      </ValidatedForm>,
    );

    await user.type(screen.getByLabelText('Age'), '25');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ age: 25 });
    });
  });

  it('shows validation error for invalid value', async () => {
    const user = userEvent.setup();
    renderField();

    await user.type(screen.getByLabelText('Age'), '200');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText('Invalid age')).toBeInTheDocument();
    });
  });

  it('shows reset button when showReset is true', () => {
    renderField({ showReset: true });
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument();
  });
});

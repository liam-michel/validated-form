import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { ValidatedForm } from '../ValidatedForm';
import { SelectField } from '../fields/SelectField';

const schema = z.object({
  color: z.enum(['red', 'green', 'blue']),
});

const options = [
  { value: 'red' as const, label: 'Red' },
  { value: 'green' as const, label: 'Green' },
  { value: 'blue' as const, label: 'Blue' },
];

function renderField(props: Partial<Parameters<typeof SelectField<typeof schema, 'color'>>[0]> = {}) {
  return render(
    <ValidatedForm schema={schema} onSubmit={async () => {}}>
      <SelectField<typeof schema, 'color'>
        name="color"
        label="Color"
        options={options}
        {...props}
      />
    </ValidatedForm>,
  );
}

describe('SelectField', () => {
  it('renders with label', () => {
    renderField();
    expect(screen.getByText('Color')).toBeInTheDocument();
  });

  it('renders default placeholder', () => {
    renderField();
    expect(screen.getByText('Select an option')).toBeInTheDocument();
  });

  it('renders custom placeholder', () => {
    renderField({ placeholder: 'Pick a color' });
    expect(screen.getByText('Pick a color')).toBeInTheDocument();
  });

  it('renders description', () => {
    renderField({ description: 'Choose your color' });
    expect(screen.getByText('Choose your color')).toBeInTheDocument();
  });

  it('shows reset button when showReset is true', () => {
    renderField({ showReset: true });
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument();
  });

  it('shows validation error on submit without selection', async () => {
    const user = userEvent.setup();
    renderField();

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText(/expected/i)).toBeInTheDocument();
    });
  });
});

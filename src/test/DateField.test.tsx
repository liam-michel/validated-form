import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { ValidatedForm } from '../ValidatedForm';
import { DateField } from '../fields/DateField';

const schema = z.object({
  birthday: z.date(),
});

function renderField(props: Partial<Parameters<typeof DateField<typeof schema>>[0]> = {}) {
  return render(
    <ValidatedForm schema={schema} onSubmit={async () => {}}>
      <DateField<typeof schema> name="birthday" label="Birthday" {...props} />
    </ValidatedForm>,
  );
}

describe('DateField', () => {
  it('renders with label', () => {
    renderField();
    expect(screen.getByText('Birthday')).toBeInTheDocument();
  });

  it('shows "Pick a date" placeholder when no date selected', () => {
    renderField();
    expect(screen.getByText('Pick a date')).toBeInTheDocument();
  });

  it('renders the date trigger button', () => {
    renderField();
    expect(screen.getByRole('button', { name: /pick a date/i })).toBeInTheDocument();
  });

  it('renders description', () => {
    renderField({ description: 'Your date of birth' });
    expect(screen.getByText('Your date of birth')).toBeInTheDocument();
  });

  it('shows reset button when showReset is true', () => {
    renderField({ showReset: true });
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument();
  });

  it('displays formatted date when a default value is provided', () => {
    render(
      <ValidatedForm
        schema={schema}
        onSubmit={async () => {}}
        defaultValues={{ birthday: new Date('2000-01-15') }}
      >
        <DateField<typeof schema> name="birthday" label="Birthday" />
      </ValidatedForm>,
    );

    expect(screen.getByText(/January 15/)).toBeInTheDocument();
  });

  it('opens calendar popover on click', async () => {
    const user = userEvent.setup();
    renderField();

    await user.click(screen.getByRole('button', { name: /pick a date/i }));

    // The DayPicker should render a grid/table for the calendar
    expect(screen.getByRole('grid')).toBeInTheDocument();
  });
});

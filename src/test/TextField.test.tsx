import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { ValidatedForm } from '../ValidatedForm';
import { TextField } from '../fields/TextField';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
});

function renderField(props: Partial<Parameters<typeof TextField<typeof schema>>[0]> = {}) {
  return render(
    <ValidatedForm schema={schema} onSubmit={async () => {}} defaultValues={{ name: '', email: '' }}>
      <TextField<typeof schema> name="name" label="Name" {...props} />
    </ValidatedForm>,
  );
}

describe('TextField', () => {
  it('renders with label', () => {
    renderField();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
  });

  it('renders placeholder', () => {
    renderField({ placeholder: 'Enter name' });
    expect(screen.getByPlaceholderText('Enter name')).toBeInTheDocument();
  });

  it('renders description', () => {
    renderField({ description: 'Your full name' });
    expect(screen.getByText('Your full name')).toBeInTheDocument();
  });

  it('accepts user input', async () => {
    const user = userEvent.setup();
    renderField();

    await user.type(screen.getByLabelText('Name'), 'Alice');
    expect(screen.getByLabelText('Name')).toHaveValue('Alice');
  });

  it('renders as disabled', () => {
    renderField({ disabled: true });
    expect(screen.getByLabelText('Name')).toBeDisabled();
  });

  it('shows validation error on submit', async () => {
    const user = userEvent.setup();
    render(
      <ValidatedForm schema={schema} onSubmit={async () => {}}>
        <TextField<typeof schema> name="email" label="Email" />
      </ValidatedForm>,
    );

    // Type an invalid email
    await user.type(screen.getByLabelText('Email'), 'notanemail');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText('Invalid email')).toBeInTheDocument();
    });
  });

  it('supports type prop (e.g. password)', () => {
    renderField({ type: 'password' });
    expect(screen.getByLabelText('Name')).toHaveAttribute('type', 'password');
  });

  it('shows reset button when showReset is true', () => {
    renderField({ showReset: true });
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument();
  });

  it('does not show reset button by default', () => {
    renderField();
    expect(screen.queryByRole('button', { name: 'Reset' })).not.toBeInTheDocument();
  });

  it('resets field value when reset is clicked', async () => {
    const user = userEvent.setup();
    render(
      <ValidatedForm schema={schema} onSubmit={async () => {}} defaultValues={{ name: 'Initial', email: '' }}>
        <TextField<typeof schema> name="name" label="Name" showReset />
      </ValidatedForm>,
    );

    await user.clear(screen.getByLabelText('Name'));
    await user.type(screen.getByLabelText('Name'), 'Changed');
    expect(screen.getByLabelText('Name')).toHaveValue('Changed');

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByLabelText('Name')).toHaveValue('Initial');
  });

  it('applies custom className', () => {
    renderField({ className: 'custom-class' });
    const wrapper = screen.getByLabelText('Name').closest('.custom-class');
    expect(wrapper).toBeInTheDocument();
  });
});

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { ValidatedForm } from '../ValidatedForm';
import { TextAreaField } from '../fields/TextAreaField';

const schema = z.object({
  bio: z.string().min(10, 'Bio must be at least 10 characters'),
});

function renderField(props: Partial<Parameters<typeof TextAreaField<typeof schema>>[0]> = {}) {
  return render(
    <ValidatedForm schema={schema} onSubmit={async () => {}} defaultValues={{ bio: '' }}>
      <TextAreaField<typeof schema> name="bio" label="Bio" {...props} />
    </ValidatedForm>,
  );
}

describe('TextAreaField', () => {
  it('renders with label', () => {
    renderField();
    expect(screen.getByLabelText('Bio')).toBeInTheDocument();
  });

  it('renders a textarea element', () => {
    renderField();
    expect(screen.getByLabelText('Bio').tagName).toBe('TEXTAREA');
  });

  it('renders placeholder', () => {
    renderField({ placeholder: 'Tell us about yourself' });
    expect(screen.getByPlaceholderText('Tell us about yourself')).toBeInTheDocument();
  });

  it('renders description', () => {
    renderField({ description: 'A short bio' });
    expect(screen.getByText('A short bio')).toBeInTheDocument();
  });

  it('accepts user input', async () => {
    const user = userEvent.setup();
    renderField();

    await user.type(screen.getByLabelText('Bio'), 'Hello world');
    expect(screen.getByLabelText('Bio')).toHaveValue('Hello world');
  });

  it('renders as disabled', () => {
    renderField({ disabled: true });
    expect(screen.getByLabelText('Bio')).toBeDisabled();
  });

  it('shows validation error on submit', async () => {
    const user = userEvent.setup();
    renderField();

    await user.type(screen.getByLabelText('Bio'), 'Short');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText('Bio must be at least 10 characters')).toBeInTheDocument();
    });
  });

  it('shows reset button when showReset is true', () => {
    renderField({ showReset: true });
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument();
  });

  it('resets field value when reset is clicked', async () => {
    const user = userEvent.setup();
    render(
      <ValidatedForm schema={schema} onSubmit={async () => {}} defaultValues={{ bio: 'Original' }}>
        <TextAreaField<typeof schema> name="bio" label="Bio" showReset />
      </ValidatedForm>,
    );

    await user.clear(screen.getByLabelText('Bio'));
    await user.type(screen.getByLabelText('Bio'), 'Changed text');
    expect(screen.getByLabelText('Bio')).toHaveValue('Changed text');

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByLabelText('Bio')).toHaveValue('Original');
  });
});

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { createForm } from '../createForm';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  bio: z.string(),
  age: z.number(),
  agree: z.boolean(),
  color: z.enum(['red', 'green', 'blue']),
});

const { Form, TextField, TextAreaField, NumberField, CheckboxField, SelectField } =
  createForm(schema);

describe('createForm', () => {
  it('returns all expected component keys', () => {
    const result = createForm(schema);

    expect(result.Form).toBeDefined();
    expect(result.TextField).toBeDefined();
    expect(result.PasswordField).toBeDefined();
    expect(result.TextAreaField).toBeDefined();
    expect(result.NumberField).toBeDefined();
    expect(result.SelectField).toBeDefined();
    expect(result.CheckboxField).toBeDefined();
    expect(result.DateField).toBeDefined();
    expect(result.SliderField).toBeDefined();
    expect(result.MultiSelectField).toBeDefined();
  });

  it('sets display names on components', () => {
    const result = createForm(schema);

    expect(result.Form.displayName).toBe('Form');
    expect(result.TextField.displayName).toBe('TextField');
    expect(result.PasswordField.displayName).toBe('PasswordField');
    expect(result.TextAreaField.displayName).toBe('TextAreaField');
    expect(result.NumberField.displayName).toBe('NumberField');
    expect(result.SelectField.displayName).toBe('SelectField');
    expect(result.CheckboxField.displayName).toBe('CheckboxField');
    expect(result.DateField.displayName).toBe('DateField');
    expect(result.SliderField.displayName).toBe('SliderField');
    expect(result.MultiSelectField.displayName).toBe('MultiSelectField');
  });

  it('renders a form with schema-bound fields', () => {
    render(
      <Form onSubmit={async () => {}} defaultValues={{ name: '', bio: '', age: 0, agree: false, color: 'red' }}>
        <TextField name="name" label="Name" />
        <TextAreaField name="bio" label="Bio" />
      </Form>,
    );

    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Bio')).toBeInTheDocument();
  });

  it('submits data through createForm components', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();

    render(
      <Form onSubmit={onSubmit} defaultValues={{ name: '', bio: '', age: 0, agree: false, color: 'red' }}>
        <TextField name="name" label="Name" />
      </Form>,
    );

    await user.type(screen.getByLabelText('Name'), 'Jane');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Jane' }),
      );
    });
  });

  it('validates through createForm components', async () => {
    const user = userEvent.setup();

    render(
      <Form onSubmit={async () => {}} defaultValues={{ name: '', bio: '', age: 0, agree: false, color: 'red' }}>
        <TextField name="name" label="Name" />
      </Form>,
    );

    await user.clear(screen.getByLabelText('Name'));
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });
  });
});

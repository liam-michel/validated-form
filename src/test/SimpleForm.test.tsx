import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { SimpleForm } from '../SimpleForm';
import { TextField } from '../fields/TextField';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
});

describe('SimpleForm', () => {
  it('renders children', () => {
    render(
      <SimpleForm schema={schema} onSubmit={async () => {}}>
        <TextField<typeof schema> name="name" label="Name" />
      </SimpleForm>,
    );
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
  });

  it('calls onSubmit with valid data', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();

    render(
      <SimpleForm schema={schema} onSubmit={onSubmit}>
        <TextField<typeof schema> name="name" label="Name" />
      </SimpleForm>,
    );

    await user.type(screen.getByLabelText('Name'), 'John');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ name: 'John' });
    });
  });

  it('shows validation error when submitted empty', async () => {
    const user = userEvent.setup();

    render(
      <SimpleForm schema={schema} onSubmit={async () => {}}>
        <TextField<typeof schema> name="name" label="Name" />
      </SimpleForm>,
    );

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(
        screen.getByText('Invalid input: expected string, received undefined'),
      ).toBeInTheDocument();
    });
  });

  it('shows root error when onSubmit throws', async () => {
    const user = userEvent.setup();

    render(
      <SimpleForm
        schema={schema}
        onSubmit={async () => {
          throw new Error('Server error');
        }}
      >
        <TextField<typeof schema> name="name" label="Name" />
      </SimpleForm>,
    );

    await user.type(screen.getByLabelText('Name'), 'John');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText('Server error')).toBeInTheDocument();
    });
  });
});

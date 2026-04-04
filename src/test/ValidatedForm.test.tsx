import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { z } from 'zod';
import { ValidatedForm } from '../ValidatedForm';
import { TextField } from '../fields/TextField';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
});

describe('ValidatedForm', () => {
  it('renders children', () => {
    render(
      <ValidatedForm schema={schema} onSubmit={async () => {}}>
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
  });

  it('calls onSubmit with valid data', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();

    render(
      <ValidatedForm schema={schema} onSubmit={onSubmit}>
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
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
      <ValidatedForm schema={schema} onSubmit={async () => {}}>
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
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
      <ValidatedForm
        schema={schema}
        onSubmit={async () => {
          throw new Error('Server error');
        }}
      >
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );

    await user.type(screen.getByLabelText('Name'), 'John');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText('Server error')).toBeInTheDocument();
    });
  });

  it('populates fields with defaultValues', () => {
    render(
      <ValidatedForm
        schema={schema}
        onSubmit={async () => {}}
        defaultValues={{ name: 'Jane' }}
      >
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );

    expect(screen.getByLabelText('Name')).toHaveValue('Jane');
  });

  it('hides submit button when hideSubmit is true', () => {
    render(
      <ValidatedForm schema={schema} onSubmit={async () => {}} hideSubmit>
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );

    expect(screen.queryByRole('button', { name: 'Submit' })).not.toBeInTheDocument();
  });

  it('renders custom submit label', () => {
    render(
      <ValidatedForm schema={schema} onSubmit={async () => {}} submitLabel="Save">
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );

    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('renders custom submit via renderSubmit', () => {
    render(
      <ValidatedForm
        schema={schema}
        onSubmit={async () => {}}
        renderSubmit={({ isSubmitting }) => (
          <button type="submit">{isSubmitting ? 'Saving...' : 'Custom Save'}</button>
        )}
      >
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );

    expect(screen.getByRole('button', { name: 'Custom Save' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Submit' })).not.toBeInTheDocument();
  });

  it('renders custom error via renderError', async () => {
    const user = userEvent.setup();

    render(
      <ValidatedForm
        schema={schema}
        onSubmit={async () => {
          throw new Error('Custom fail');
        }}
        renderError={(msg) => <div data-testid="custom-error">Error: {msg}</div>}
      >
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );

    await user.type(screen.getByLabelText('Name'), 'John');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByTestId('custom-error')).toHaveTextContent('Error: Custom fail');
    });
  });

  it('supports children as render function', () => {
    render(
      <ValidatedForm schema={schema} onSubmit={async () => {}}>
        {(form) => (
          <div data-testid="render-child">
            {form.formState.isSubmitting ? 'loading' : 'ready'}
          </div>
        )}
      </ValidatedForm>,
    );

    expect(screen.getByTestId('render-child')).toHaveTextContent('ready');
  });

  it('sets field-level errors from onSubmit throw with fieldErrors', async () => {
    const user = userEvent.setup();

    render(
      <ValidatedForm
        schema={schema}
        onSubmit={async () => {
          throw { data: { fieldErrors: { name: 'Name is already taken' } } };
        }}
      >
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );

    await user.type(screen.getByLabelText('Name'), 'John');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText('Name is already taken')).toBeInTheDocument();
    });
  });

  it('shows fallback message when error has no message', async () => {
    const user = userEvent.setup();

    render(
      <ValidatedForm
        schema={schema}
        onSubmit={async () => {
          throw {};
        }}
      >
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );

    await user.type(screen.getByLabelText('Name'), 'John');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    });
  });

  it('disables submit button while submitting', async () => {
    const user = userEvent.setup();
    let resolveSubmit: () => void;
    const submitPromise = new Promise<void>((resolve) => {
      resolveSubmit = resolve;
    });

    render(
      <ValidatedForm schema={schema} onSubmit={() => submitPromise}>
        <TextField<typeof schema> name="name" label="Name" />
      </ValidatedForm>,
    );

    await user.type(screen.getByLabelText('Name'), 'John');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Submitting...' })).toBeDisabled();
    });

    resolveSubmit!();

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Submit' })).toBeEnabled();
    });
  });
});

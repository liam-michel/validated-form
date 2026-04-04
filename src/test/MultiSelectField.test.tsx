import { render, screen } from '@testing-library/react';
import { z } from 'zod';
import { ValidatedForm } from '../ValidatedForm';
import { MultiSelectField } from '../fields/MultiSelectField';

const schema = z.object({
  tags: z.array(z.string()).min(1, 'Select at least one tag'),
});

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
];

function renderField(props: Partial<Parameters<typeof MultiSelectField<typeof schema>>[0]> = {}) {
  return render(
    <ValidatedForm schema={schema} onSubmit={async () => {}} defaultValues={{ tags: [] }}>
      <MultiSelectField<typeof schema>
        name="tags"
        label="Tags"
        options={options}
        {...props}
      />
    </ValidatedForm>,
  );
}

describe('MultiSelectField', () => {
  it('renders with label', () => {
    renderField();
    expect(screen.getByText('Tags')).toBeInTheDocument();
  });

  it('shows default placeholder', () => {
    renderField();
    expect(screen.getByText('Select options...')).toBeInTheDocument();
  });

  it('shows custom placeholder', () => {
    renderField({ placeholder: 'Choose tags' });
    expect(screen.getByText('Choose tags')).toBeInTheDocument();
  });

  it('renders the combobox trigger', () => {
    renderField();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders description', () => {
    renderField({ description: 'Pick your frameworks' });
    expect(screen.getByText('Pick your frameworks')).toBeInTheDocument();
  });

  it('shows reset button when showReset is true', () => {
    renderField({ showReset: true });
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument();
  });

  it('renders selected values as tags', () => {
    render(
      <ValidatedForm schema={schema} onSubmit={async () => {}} defaultValues={{ tags: ['react', 'vue'] }}>
        <MultiSelectField<typeof schema>
          name="tags"
          label="Tags"
          options={options}
        />
      </ValidatedForm>,
    );

    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('Vue')).toBeInTheDocument();
  });

  it('renders as disabled', () => {
    renderField({ disabled: true });
    expect(screen.getByRole('combobox')).toBeDisabled();
  });
});

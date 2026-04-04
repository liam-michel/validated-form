import { render, screen } from '@testing-library/react';
import { z } from 'zod';
import { SimpleForm } from '../SimpleForm';
import { SliderField } from '../fields/SliderField';

const schema = z.object({
  volume: z.number().min(0).max(100),
});

function renderField(props: Partial<Parameters<typeof SliderField<typeof schema>>[0]> = {}) {
  return render(
    <SimpleForm schema={schema} onSubmit={async () => {}} defaultValues={{ volume: 50 }}>
      <SliderField<typeof schema> name="volume" label="Volume" {...props} />
    </SimpleForm>,
  );
}

describe('SliderField', () => {
  it('renders with label', () => {
    renderField();
    expect(screen.getByText('Volume')).toBeInTheDocument();
  });

  it('displays the current value', () => {
    renderField();
    expect(screen.getByText('50')).toBeInTheDocument();
  });

  it('renders the slider element', () => {
    renderField();
    expect(screen.getByRole('slider')).toBeInTheDocument();
  });

  it('renders description', () => {
    renderField({ description: 'Adjust volume' });
    expect(screen.getByText('Adjust volume')).toBeInTheDocument();
  });

  it('shows reset button when showReset is true', () => {
    renderField({ showReset: true });
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument();
  });

  it('does not show reset button by default', () => {
    renderField();
    expect(screen.queryByRole('button', { name: 'Reset' })).not.toBeInTheDocument();
  });

  it('uses min value when no default is provided', () => {
    render(
      <SimpleForm schema={schema} onSubmit={async () => {}}>
        <SliderField<typeof schema> name="volume" label="Volume" min={10} max={100} />
      </SimpleForm>,
    );
    expect(screen.getByText('10')).toBeInTheDocument();
  });
});

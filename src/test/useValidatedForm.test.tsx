import { renderHook, act } from '@testing-library/react';
import { z } from 'zod';
import { useValidatedForm } from '../hooks/useValidatedForm';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  age: z.number().min(0),
});

describe('useValidatedForm', () => {
  it('returns a form instance', () => {
    const { result } = renderHook(() => useValidatedForm({ schema }));

    expect(result.current).toBeDefined();
    expect(result.current.register).toBeDefined();
    expect(result.current.handleSubmit).toBeDefined();
    expect(result.current.formState).toBeDefined();
    expect(result.current.control).toBeDefined();
  });

  it('accepts defaultValues', () => {
    const { result } = renderHook(() =>
      useValidatedForm({
        schema,
        defaultValues: { name: 'Alice', age: 30 },
      }),
    );

    expect(result.current.getValues()).toEqual({ name: 'Alice', age: 30 });
  });

  it('validates with zod schema on trigger', async () => {
    const { result } = renderHook(() =>
      useValidatedForm({
        schema,
        defaultValues: { name: '', age: 0 },
      }),
    );

    let isValid: boolean;
    await act(async () => {
      isValid = await result.current.trigger();
    });

    expect(isValid!).toBe(false);
  });

  it('passes validation with valid data', async () => {
    const { result } = renderHook(() =>
      useValidatedForm({
        schema,
        defaultValues: { name: 'Alice', age: 25 },
      }),
    );

    let isValid: boolean;
    await act(async () => {
      isValid = await result.current.trigger();
    });

    expect(isValid!).toBe(true);
  });

  it('allows setting values programmatically', () => {
    const { result } = renderHook(() => useValidatedForm({ schema }));

    act(() => {
      result.current.setValue('name', 'Bob');
    });

    expect(result.current.getValues('name')).toBe('Bob');
  });

  it('allows resetting the form', () => {
    const { result } = renderHook(() =>
      useValidatedForm({
        schema,
        defaultValues: { name: 'Alice', age: 25 },
      }),
    );

    act(() => {
      result.current.setValue('name', 'Changed');
    });
    expect(result.current.getValues('name')).toBe('Changed');

    act(() => {
      result.current.reset();
    });
    expect(result.current.getValues('name')).toBe('Alice');
  });
});

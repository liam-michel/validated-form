import { useForm, FormProvider } from 'react-hook-form';
import type { FieldValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { ValidatedFormProps } from './types';

export function ValidatedForm<
  TSchema extends z.ZodType<FieldValues, FieldValues>,
  TInput extends FieldValues = z.input<TSchema> & FieldValues,
  TOutput extends FieldValues = z.output<TSchema> & FieldValues,
>({
  children,
  schema,
  onSubmit,
  defaultValues,
  form: externalForm,
  submitLabel,
  hideSubmit,
  renderSubmit,
  renderError,
}: ValidatedFormProps<TInput, TOutput, TSchema>) {
  const internalForm = useForm<TInput, any, TOutput>({
    resolver: zodResolver(schema as any),
    defaultValues,
  });

  const form = externalForm ?? internalForm;

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await onSubmit(data);
    } catch (err: any) {
      const fieldErrors = err?.data?.fieldErrors;
      if (fieldErrors) {
        Object.entries(fieldErrors).forEach(([field, message]) => {
          form.setError(field as any, { message: message as string });
        });
      } else {
        form.setError('root', {
          message: err?.data?.message ?? err?.message ?? 'Something went wrong',
        });
      }
    }
  });

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {typeof children === 'function' ? children(form) : children}
        {form.formState.errors.root &&
          (renderError ? (
            renderError(form.formState.errors.root.message!)
          ) : (
            <p className="text-sm font-medium text-destructive">
              {form.formState.errors.root.message}
            </p>
          ))}
        {renderSubmit
          ? renderSubmit({
              isSubmitting: form.formState.isSubmitting,
              reset: form.reset,
            })
          : !hideSubmit && (
              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50"
              >
                {form.formState.isSubmitting
                  ? 'Submitting...'
                  : (submitLabel ?? 'Submit')}
              </button>
            )}
      </form>
    </FormProvider>
  );
}

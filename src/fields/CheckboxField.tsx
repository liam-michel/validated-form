import { Controller, useFormContext } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { cn } from '../utils/cn';
import type { BaseFieldProps, BooleanFieldsOf } from '../types';

export function CheckboxField<
  TSchema extends z.ZodObject<Record<string, any>>,
>({
  name,
  label,
  disabled,
  description,
  className,
  form,
}: BaseFieldProps & {
  name: BooleanFieldsOf<TSchema>;
  form?: UseFormReturn<z.input<TSchema>>;
}) {
  const contextForm = useFormContext<z.input<TSchema>>();
  const actualForm = form || contextForm;

  return (
    <Controller
      control={actualForm.control}
      name={name as any}
      render={({ field, fieldState }) => (
        <div className={cn('space-y-2', className)}>
          <div className="flex items-center gap-3">
            <CheckboxPrimitive.Root
              id={name as string}
              checked={!!field.value}
              onCheckedChange={(checked) => field.onChange(checked)}
              disabled={disabled}
              className="h-4 w-4 shrink-0 rounded-sm border border-primary shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
            >
              <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
                <Check className="h-3 w-3" />
              </CheckboxPrimitive.Indicator>
            </CheckboxPrimitive.Root>
            <label
              htmlFor={name as string}
              className="text-sm font-medium leading-none"
            >
              {label}
            </label>
          </div>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
          {fieldState.error && (
            <p className="text-sm font-medium text-destructive">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
}

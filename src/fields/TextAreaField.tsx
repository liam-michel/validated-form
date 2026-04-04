import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import { cn } from '../utils/cn';
import type { BaseFieldProps, StringFieldsOf } from '../types';

export function TextAreaField<
  TSchema extends z.ZodObject<Record<string, any>>,
>({
  name,
  label,
  placeholder,
  disabled,
  description,
  className,
  form,
  showReset,
}: BaseFieldProps & {
  name: StringFieldsOf<TSchema>;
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
          <div className="flex items-center justify-between">
            <label htmlFor={name as string} className="text-sm font-medium leading-none">{label}</label>
            {showReset && (
              <button
                type="button"
                onClick={() => actualForm.resetField(name as any)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Reset
              </button>
            )}
          </div>
          <textarea
            {...field}
            id={name as string}
            value={(field.value as string) ?? ''}
            placeholder={placeholder}
            disabled={disabled}
            className="flex min-h-[75px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          />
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

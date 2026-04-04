import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '../utils/cn';
import type { BaseFieldProps, NumberFieldsOf } from '../types';

export function SliderField<TSchema extends z.ZodObject<Record<string, any>>>({
  name,
  label,
  description,
  disabled,
  className,
  form,
  min = 0,
  max = 100,
  step = 1,
  showReset,
}: BaseFieldProps & {
  name: NumberFieldsOf<TSchema>;
  form?: UseFormReturn<z.input<TSchema>>;
  min?: number;
  max?: number;
  step?: number;
}) {
  const contextForm = useFormContext<z.input<TSchema>>();
  const actualForm = form || contextForm;

  return (
    <Controller
      control={actualForm.control}
      name={name as any}
      render={({ field, fieldState }) => {
        const value = field.value !== undefined ? (field.value as number) : min;

        return (
          <div className={cn('space-y-2', className)}>
            <div className="flex items-center justify-between">
              <label htmlFor={name as string} className="text-sm font-medium leading-none">
                {label}
              </label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">{value}</span>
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
            </div>
            <SliderPrimitive.Root
              value={[value]}
              onValueChange={([val]) => field.onChange(val)}
              min={min}
              max={max}
              step={step}
              disabled={disabled}
              className="relative flex w-full touch-none select-none items-center"
            >
              <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
                <SliderPrimitive.Range className="absolute h-full bg-primary" />
              </SliderPrimitive.Track>
              <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" />
            </SliderPrimitive.Root>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
            {fieldState.error && (
              <p className="text-sm font-medium text-destructive">
                {fieldState.error.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}

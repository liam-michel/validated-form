import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import { DayPicker } from 'react-day-picker';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { cn } from '../utils/cn';
import type { BaseFieldProps, DateFieldsOf } from '../types';

export function DateField<TSchema extends z.ZodObject<Record<string, any>>>({
  name,
  label,
  description,
  className,
  form,
  showReset,
}: BaseFieldProps & {
  name: DateFieldsOf<TSchema>;
  form?: UseFormReturn<z.input<TSchema>>;
}) {
  const contextForm = useFormContext<z.input<TSchema>>();
  const actualForm = form || contextForm;

  return (
    <Controller
      control={actualForm.control}
      name={name as any}
      render={({ field, fieldState }) => {
        const date = field.value ? new Date(field.value as any) : undefined;

        return (
          <div className={cn('space-y-2', className)}>
            <div className="flex items-center justify-between">
              <label htmlFor={name as string} className="text-sm font-medium leading-none">
                {label}
              </label>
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
            <PopoverPrimitive.Root>
              <PopoverPrimitive.Trigger asChild>
                <button
                  type="button"
                  className={cn(
                    'flex h-9 w-full items-center justify-start gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
                    !date && 'text-muted-foreground',
                  )}
                >
                  <CalendarIcon className="h-4 w-4" />
                  {date ? format(date, 'PPP') : 'Pick a date'}
                </button>
              </PopoverPrimitive.Trigger>
              <PopoverPrimitive.Portal>
                <PopoverPrimitive.Content
                  align="start"
                  className="z-50 rounded-md border bg-popover p-0 text-popover-foreground shadow-md outline-none"
                >
                  <DayPicker
                    mode="single"
                    selected={date}
                    onSelect={(d) => field.onChange(d)}
                    className="p-3"
                  />
                </PopoverPrimitive.Content>
              </PopoverPrimitive.Portal>
            </PopoverPrimitive.Root>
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

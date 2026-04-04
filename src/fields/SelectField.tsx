import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '../utils/cn';
import type { BaseFieldProps, SelectFieldsOf } from '../types';

export function SelectField<
  TSchema extends z.ZodObject<Record<string, any>>,
  TField extends SelectFieldsOf<TSchema>,
>({
  name,
  label,
  placeholder,
  disabled,
  description,
  className,
  form,
  options,
  showReset,
}: BaseFieldProps & {
  name: TField;
  form?: UseFormReturn<z.input<TSchema>>;
  options: Array<{
    value: z.input<TSchema>[TField];
    label: string;
  }>;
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
          <SelectPrimitive.Root
            onValueChange={field.onChange}
            value={String(field.value || '')}
            disabled={disabled}
          >
            <SelectPrimitive.Trigger className="flex h-9 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
              <SelectPrimitive.Value
                placeholder={placeholder ?? 'Select an option'}
              />
              <SelectPrimitive.Icon>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectPrimitive.Portal>
              <SelectPrimitive.Content className="relative z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md">
                <SelectPrimitive.Viewport className="p-1">
                  {options.map((option) => (
                    <SelectPrimitive.Item
                      key={String(option.value)}
                      value={String(option.value)}
                      className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                    >
                      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                        <SelectPrimitive.ItemIndicator>
                          <Check className="h-4 w-4" />
                        </SelectPrimitive.ItemIndicator>
                      </span>
                      <SelectPrimitive.ItemText>
                        {option.label}
                      </SelectPrimitive.ItemText>
                    </SelectPrimitive.Item>
                  ))}
                </SelectPrimitive.Viewport>
              </SelectPrimitive.Content>
            </SelectPrimitive.Portal>
          </SelectPrimitive.Root>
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

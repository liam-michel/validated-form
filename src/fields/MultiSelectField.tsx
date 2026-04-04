import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Command } from 'cmdk';
import { Check, ChevronsUpDown, X } from 'lucide-react';
import { cn } from '../utils/cn';
import type { BaseFieldProps } from '../types';

export function MultiSelectField<
  TSchema extends z.ZodObject<Record<string, any>>,
>({
  name,
  label,
  description,
  disabled,
  form,
  className,
  options,
  placeholder = 'Select options...',
  showReset,
}: BaseFieldProps & {
  name: keyof z.input<TSchema>;
  form?: UseFormReturn<z.input<TSchema>>;
  options: Array<{ value: string; label: string }>;
}) {
  const contextForm = useFormContext<z.input<TSchema>>();
  const actualForm = form || contextForm;

  return (
    <Controller
      control={actualForm.control}
      name={name as any}
      render={({ field, fieldState }) => {
        const selected: string[] = Array.isArray(field.value)
          ? field.value
          : [];

        const toggle = (val: string) => {
          const next = selected.includes(val)
            ? selected.filter((v) => v !== val)
            : [...selected, val];
          field.onChange(next);
        };

        return (
          <div className={cn('space-y-2', className)}>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium leading-none">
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
                  role="combobox"
                  disabled={disabled}
                  className={cn(
                    'flex min-h-9 w-full flex-wrap items-center justify-between gap-1 rounded-md border border-input bg-transparent px-3 py-1.5 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
                    !selected.length && 'text-muted-foreground',
                  )}
                >
                  <div className="flex flex-wrap gap-1">
                    {selected.length
                      ? selected.map((val) => (
                          <span
                            key={val}
                            className="inline-flex items-center gap-1 rounded-md border bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground"
                          >
                            {options.find((o) => o.value === val)?.label ?? val}
                            <span
                              onClick={(e) => {
                                e.stopPropagation();
                                toggle(val);
                              }}
                              className="cursor-pointer"
                            >
                              <X className="h-3 w-3" />
                            </span>
                          </span>
                        ))
                      : placeholder}
                  </div>
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </button>
              </PopoverPrimitive.Trigger>
              <PopoverPrimitive.Portal>
                <PopoverPrimitive.Content
                  align="start"
                  className="z-50 min-w-[200px] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md outline-none"
                >
                  <Command>
                    <div className="flex items-center border-b px-3">
                      <Command.Input
                        placeholder="Search..."
                        className="flex h-9 w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
                      />
                    </div>
                    <Command.List className="max-h-[200px] overflow-y-auto p-1">
                      <Command.Empty className="py-6 text-center text-sm">
                        No options found.
                      </Command.Empty>
                      <Command.Group>
                        {options.map((option) => (
                          <Command.Item
                            key={option.value}
                            value={option.value}
                            onSelect={() => toggle(option.value)}
                            className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-accent aria-selected:text-accent-foreground"
                          >
                            <Check
                              className={cn(
                                'mr-2 h-4 w-4',
                                selected.includes(option.value)
                                  ? 'opacity-100'
                                  : 'opacity-0',
                              )}
                            />
                            {option.label}
                          </Command.Item>
                        ))}
                      </Command.Group>
                    </Command.List>
                  </Command>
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

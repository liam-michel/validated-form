import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { DefaultValues, FieldValues } from 'react-hook-form';
import type { z } from 'zod';

export function useValidatedForm<TSchema extends z.ZodType<any, FieldValues>>({
  schema,
  defaultValues,
}: {
  schema: TSchema;
  defaultValues?: DefaultValues<z.input<TSchema>>;
}) {
  return useForm<z.input<TSchema>, any, z.output<TSchema>>({
    resolver: zodResolver(schema),
    defaultValues,
  });
}

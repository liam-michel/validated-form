import type { DefaultValues } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import type { StandardSchemaV1 } from '@standard-schema/spec';
import z from 'zod';
export type BaseFieldProps = {
  label: string;
  description?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  showReset?: boolean;
};
export type SchemaInput<T extends StandardSchemaV1<any, any>> =
  T extends StandardSchemaV1<infer I, any> ? I : never;

export type SchemaOutput<T extends StandardSchemaV1<any, any>> =
  T extends StandardSchemaV1<any, infer O> ? O : never;

export type ValidatedFormProps<TSchema extends StandardSchemaV1<any, any>> = {
  schema: TSchema;

  onSubmit: (data: SchemaOutput<TSchema>) => Promise<void>;

  defaultValues?: DefaultValues<SchemaInput<TSchema>>;

  children:
    | React.ReactNode
    | ((
        form: UseFormReturn<SchemaInput<TSchema>, any, SchemaOutput<TSchema>>,
      ) => React.ReactNode);

  form?: UseFormReturn<SchemaInput<TSchema>, any, SchemaOutput<TSchema>>;
  components?: Partial<FormComponents>;

  submitLabel?: string;
  hideSubmit?: boolean;

  renderSubmit?: (state: {
    isSubmitting: boolean;
    reset: () => void;
  }) => React.ReactNode;

  renderError?: (message: string) => React.ReactNode;
};
export type FormComponents = {
  Input: React.ComponentType<React.InputHTMLAttributes<HTMLInputElement>>;
  Textarea: React.ComponentType<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>
  >;
  Button: React.ComponentType<
    React.ButtonHTMLAttributes<HTMLButtonElement> & {
      variant?: string;
      size?: string;
    }
  >;
  Label: React.ComponentType<React.LabelHTMLAttributes<HTMLLabelElement>>;
};

export type StringFieldsOf<TSchema extends z.ZodObject<Record<string, any>>> = {
  [K in keyof z.input<TSchema>]: NonNullable<z.input<TSchema>[K]> extends string
    ? K
    : never;
}[keyof z.input<TSchema>];

export type PasswordFieldsOf<TSchema extends z.ZodObject<Record<string, any>>> =
  {
    [K in keyof z.input<TSchema>]: NonNullable<
      z.input<TSchema>[K]
    > extends string
      ? K
      : never;
  }[keyof z.input<TSchema>];

export type NumberFieldsOf<TSchema extends z.ZodObject<Record<string, any>>> = {
  [K in keyof z.input<TSchema>]: NonNullable<z.input<TSchema>[K]> extends number
    ? K
    : never;
}[keyof z.input<TSchema>];

export type BooleanFieldsOf<TSchema extends z.ZodObject<Record<string, any>>> =
  {
    [K in keyof z.input<TSchema>]: NonNullable<
      z.input<TSchema>[K]
    > extends boolean
      ? K
      : never;
  }[keyof z.input<TSchema>];

export type DateFieldsOf<TSchema extends z.ZodObject<Record<string, any>>> = {
  [K in keyof z.input<TSchema>]: NonNullable<z.input<TSchema>[K]> extends
    | Date
    | string
    ? K
    : never;
}[keyof z.input<TSchema>];

export type SelectFieldsOf<TSchema extends z.ZodObject<Record<string, any>>> = {
  [K in keyof TSchema['shape']]: TSchema['shape'][K] extends
    | z.ZodOptional<z.ZodEnum<any>>
    | z.ZodNullable<z.ZodEnum<any>>
    | z.ZodEnum<any>
    | z.ZodOptional<z.ZodEnum<any>>
    | z.ZodUnion<readonly [z.ZodTypeAny, z.ZodTypeAny, ...z.ZodTypeAny[]]>
    | z.ZodOptional<
        z.ZodUnion<readonly [z.ZodTypeAny, z.ZodTypeAny, ...z.ZodTypeAny[]]>
      >
    ? K
    : never;
}[keyof TSchema['shape']];

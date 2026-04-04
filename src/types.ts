import type { DefaultValues } from 'react-hook-form';
import type { FieldValues } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import z from 'zod';
export type BaseFieldProps = {
  label: string;
  description?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  showReset?: boolean;
};

export type ValidatedFormProps<TInput extends FieldValues, TOutput, TSchema> = {
  schema: TSchema;
  onSubmit: (data: TOutput) => Promise<void>;
  defaultValues?: DefaultValues<TInput>;
  children:
    | React.ReactNode
    | ((form: UseFormReturn<TInput, any, TOutput>) => React.ReactNode);
  form?: UseFormReturn<TInput, any, TOutput>;
  submitLabel?: string;
  hideSubmit?: boolean;
  renderSubmit?: (state: {
    isSubmitting: boolean;
    reset: () => void;
  }) => React.ReactNode;
  renderError?: (message: string) => React.ReactNode;
  components?: Partial<FormComponents>;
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


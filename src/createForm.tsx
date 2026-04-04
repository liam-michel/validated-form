import { ValidatedForm } from '.';
import z from 'zod';
import type { DefaultValues } from 'react-hook-form';
import {
  TextField,
  TextAreaField,
  NumberField,
  SelectField,
  CheckboxField,
  DateField,
  SliderField,
  MultiSelectField,
} from './fields';
import type { SelectFieldsOf } from '.';
import type { FormComponents } from './types';
import type { StandardSchemaV1 } from '@standard-schema/spec';
export function createForm<TSchema extends z.ZodObject<Record<string, any>>>(
  schema: TSchema,
) {
  const Form = ({
    children,
    onSubmit,
    defaultValues,
    components,
  }: {
    children: React.ReactNode;
    onSubmit: (data: z.output<TSchema>) => Promise<void>;
    defaultValues?: DefaultValues<z.input<TSchema>>;
    components?: Partial<FormComponents>;
  }) => (
    <ValidatedForm
      schema={
        schema as unknown as StandardSchemaV1<
          z.input<TSchema>,
          z.output<TSchema>
        >
      }
      onSubmit={onSubmit as any}
      defaultValues={defaultValues as any}
      components={components}
    >
      {children}
    </ValidatedForm>
  );
  Form.displayName = 'Form';

  const SchemaTextField = (
    props: Omit<Parameters<typeof TextField<TSchema>>[0], 'form'>,
  ) => <TextField<TSchema> {...props} />;
  SchemaTextField.displayName = 'TextField';

  const SchemaPasswordField = (
    props: Omit<Parameters<typeof TextField<TSchema>>[0], 'form'>,
  ) => <TextField<TSchema> {...props} />;
  SchemaPasswordField.displayName = 'PasswordField';

  const SchemaTextAreaField = (
    props: Omit<Parameters<typeof TextAreaField<TSchema>>[0], 'form'>,
  ) => <TextAreaField<TSchema> {...props} />;
  SchemaTextAreaField.displayName = 'TextAreaField';

  const SchemaNumberField = (
    props: Omit<Parameters<typeof NumberField<TSchema>>[0], 'form'>,
  ) => <NumberField<TSchema> {...props} />;
  SchemaNumberField.displayName = 'NumberField';

  const SchemaSelectField = <TField extends SelectFieldsOf<TSchema>>(
    props: Omit<Parameters<typeof SelectField<TSchema, TField>>[0], 'form'>,
  ) => <SelectField<TSchema, TField> {...props} />;
  SchemaSelectField.displayName = 'SelectField';

  const SchemaCheckboxField = (
    props: Omit<Parameters<typeof CheckboxField<TSchema>>[0], 'form'>,
  ) => <CheckboxField<TSchema> {...props} />;
  SchemaCheckboxField.displayName = 'CheckboxField';

  const SchemaDateField = (
    props: Omit<Parameters<typeof DateField<TSchema>>[0], 'form'>,
  ) => <DateField<TSchema> {...props} />;
  SchemaDateField.displayName = 'DateField';

  const SchemaSliderField = (
    props: Omit<Parameters<typeof SliderField<TSchema>>[0], 'form'>,
  ) => <SliderField<TSchema> {...props} />;
  SchemaSliderField.displayName = 'SliderField';

  const SchemaMultiSelectField = (
    props: Omit<Parameters<typeof MultiSelectField<TSchema>>[0], 'form'>,
  ) => <MultiSelectField<TSchema> {...props} />;
  SchemaMultiSelectField.displayName = 'MultiSelectField';

  return {
    Form,
    TextField: SchemaTextField,
    PasswordField: SchemaPasswordField,
    TextAreaField: SchemaTextAreaField,
    NumberField: SchemaNumberField,
    SelectField: SchemaSelectField,
    CheckboxField: SchemaCheckboxField,
    DateField: SchemaDateField,
    SliderField: SchemaSliderField,
    MultiSelectField: SchemaMultiSelectField,
  };
}

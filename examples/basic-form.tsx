/**
 * Basic usage example — individual field components with ValidatedForm
 */
import {
  ValidatedForm,
  TextField,
  NumberField,
  CheckboxField,
} from '@liam-michel/validated-form';
import { z } from 'zod';

const signupSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.email('Please enter a valid email'),
  age: z.number().min(18, 'Must be at least 18'),
  acceptTerms: z.boolean().refine((v) => v, 'You must accept the terms'),
});

export function SignupForm() {
  return (
    <ValidatedForm
      schema={signupSchema}
      defaultValues={{ name: '', email: '', age: 0, acceptTerms: false }}
      onSubmit={async (data) => {
        // data is typed as { name: string; email: string; age: number; acceptTerms: boolean }
        await fetch('/api/signup', {
          method: 'POST',
          body: JSON.stringify(data),
        });
      }}
      submitLabel="Sign Up"
    >
      <TextField<typeof signupSchema>
        name="name"
        label="Full Name"
        placeholder="Jane Doe"
      />
      <TextField<typeof signupSchema>
        name="email"
        label="Email"
        type="email"
        placeholder="jane@example.com"
      />
      <NumberField<typeof signupSchema> name="age" label="Age" />
      <CheckboxField<typeof signupSchema>
        name="acceptTerms"
        label="I accept the terms and conditions"
      />
    </ValidatedForm>
  );
}

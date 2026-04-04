import { createForm } from '@liam-michel/validated-form';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  bio: z.string().max(500, 'Bio must be under 500 characters'),
  age: z.number().min(18, 'Must be at least 18').max(150, 'Invalid age'),
  role: z.enum(['admin', 'editor', 'viewer']),
  satisfaction: z.number().min(0).max(10),
  acceptTerms: z.boolean().refine((v) => v, 'You must accept the terms'),
});

const {
  Form,
  TextField,
  TextAreaField,
  NumberField,
  SelectField,
  SliderField,
  CheckboxField,
} = createForm(schema);

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--background)] flex items-start justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">ValidatedForm Demo</h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">
            A type-safe form built with Zod + React Hook Form
          </p>
        </div>
        <Form
          onSubmit={async (data) => {
            await new Promise((r) => setTimeout(r, 1000));
            alert(JSON.stringify(data, null, 2));
          }}
          defaultValues={{
            name: '',
            email: '',
            bio: '',
            age: 0,
            role: 'viewer',
            satisfaction: 5,
            acceptTerms: false,
          }}
        >
          <TextField name="name" label="Full Name" placeholder="Jane Doe" />
          <TextField
            name="email"
            label="Email"
            placeholder="jane@example.com"
          />
          <TextAreaField
            name="bio"
            label="Bio"
            placeholder="Tell us about yourself..."
          />
          <NumberField name="age" label="Age" placeholder="25" />
          <SelectField
            name="role"
            label="Role"
            options={[
              { value: 'admin', label: 'Admin' },
              { value: 'editor', label: 'Editor' },
              { value: 'viewer', label: 'Viewer' },
            ]}
          />
          <SliderField
            name="satisfaction"
            label="Satisfaction"
            min={0}
            max={10}
            step={1}
          />
          <CheckboxField
            name="acceptTerms"
            label="I accept the terms and conditions"
          />
        </Form>
      </div>
    </div>
  );
}

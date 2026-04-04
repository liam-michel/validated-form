/**
 * createForm example — schema-bound factory for cleaner usage without manual generics
 */
import { createForm } from '@liam-michel/validated-form';
import { z } from 'zod';

const profileSchema = z.object({
  displayName: z.string().min(1, 'Display name is required'),
  bio: z.string().max(500, 'Bio must be under 500 characters'),
  role: z.enum(['admin', 'editor', 'viewer']),
  notifications: z.boolean(),
});

// Create typed components — no generics needed at the call site
const { Form, TextField, TextAreaField, SelectField, CheckboxField } = createForm(profileSchema);

export function ProfileForm() {
  return (
    <Form
      onSubmit={async (data) => {
        await fetch('/api/profile', {
          method: 'PUT',
          body: JSON.stringify(data),
        });
      }}
      defaultValues={{
        displayName: '',
        bio: '',
        role: 'viewer',
        notifications: true,
      }}
    >
      <TextField name="displayName" label="Display Name" />
      <TextAreaField name="bio" label="Bio" placeholder="Tell us about yourself" />
      <SelectField
        name="role"
        label="Role"
        options={[
          { value: 'admin', label: 'Admin' },
          { value: 'editor', label: 'Editor' },
          { value: 'viewer', label: 'Viewer' },
        ]}
      />
      <CheckboxField name="notifications" label="Enable email notifications" />
    </Form>
  );
}

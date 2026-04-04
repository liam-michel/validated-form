/**
 * External form control example — using useValidatedForm for programmatic access
 */
import {
  ValidatedForm,
  TextField,
  useValidatedForm,
} from '@liam-michel/validated-form';
import { z } from 'zod';

const searchSchema = z.object({
  query: z.string().min(1, 'Enter a search term'),
});

export function SearchForm() {
  const form = useValidatedForm({
    schema: searchSchema,
    defaultValues: { query: '' },
  });

  // Watch a value reactively
  const query = form.watch('query');

  return (
    <div>
      <p>Current query: {query || '(empty)'}</p>

      <ValidatedForm
        schema={searchSchema}
        form={form}
        onSubmit={async (data) => {
          console.log('Searching for:', data.query);
        }}
        renderSubmit={({ isSubmitting }) => (
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Searching...' : 'Search'}
            </button>
            <button type="button" onClick={() => form.reset()}>
              Clear
            </button>
          </div>
        )}
      >
        <TextField<typeof searchSchema>
          name="query"
          label="Search"
          placeholder="Type something..."
        />
      </ValidatedForm>
    </div>
  );
}

import React from 'react';
import type { FormComponents } from '../types';

const FormComponentsContext = React.createContext<FormComponents | null>(null);

export function useFormComponents(): FormComponents {
  const ctx = React.useContext(FormComponentsContext);
  if (!ctx)
    throw new Error('useFormComponents must be used inside a ValidatedForm');
  return ctx;
}

export function FormComponentsProvider({
  components,
  children,
}: {
  components: FormComponents;
  children: React.ReactNode;
}) {
  return (
    <FormComponentsContext.Provider value={components}>
      {children}
    </FormComponentsContext.Provider>
  );
}

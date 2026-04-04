import type { FormComponents } from '../types';

export const defaultComponents: FormComponents = {
  Input: (props) => <input {...props} />,
  Textarea: (props) => <textarea {...props} />,
  Button: ({ variant: _variant, size: _size, ...props }) => <button {...props} />,
  Label: (props) => <label {...props} />,
};

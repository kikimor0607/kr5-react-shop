export default function FormField({ name, label, error, multiline, ...inputProps }) {
  const id = `order-${name}`;
  const Input = multiline ? 'textarea' : 'input';
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    <Input {...inputProps} id={id} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
    {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
  </div>;
}

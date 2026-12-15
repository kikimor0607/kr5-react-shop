import TextField from '@mui/material/TextField';

export default function FormField({ name, label, error, maxLength, ...inputProps }) {
  return <TextField
    {...inputProps}
    id={`order-${name}`}
    name={name}
    label={label}
    error={Boolean(error)}
    helperText={error}
    slotProps={{ htmlInput: { maxLength } }}
    size="small"
    fullWidth
  />;
}

import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';

export default function RequestStatus({ isLoading, error, retry }) {
  if (isLoading) return <div role="status">
    <p>Загружаем товары…</p>
    <Skeleton variant="rounded" width="100%" height={96} aria-hidden="true" />
  </div>;
  if (error) return <Alert severity="error">
    <p>{error}</p><Button variant="outlined" size="small" onClick={retry}>Повторить загрузку</Button>
  </Alert>;
  return null;
}

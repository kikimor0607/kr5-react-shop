export default function RequestStatus({ isLoading, error, retry }) {
  if (isLoading) return <p role="status">Загружаем товары…</p>;
  if (error) return <div className="panel" role="alert">
    <p>{error}</p><button className="button secondary" onClick={retry}>Повторить загрузку</button>
  </div>;
  return null;
}

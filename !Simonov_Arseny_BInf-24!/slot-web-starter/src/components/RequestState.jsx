export default function RequestState({ loading, error, empty, emptyText, onRetry, children }) {
  if (loading) return <div className="notice" role="status">Загрузка…</div>;
  if (error) return <div className="notice error" role="alert">
    <strong>{error.status === 404 ? 'Не найдено' : 'Не удалось получить данные'}</strong>
    <p>{error.message}</p><button className="secondary" onClick={onRetry}>Повторить запрос</button>
  </div>;
  if (empty) return <div className="notice">{emptyText}</div>;
  return children;
}

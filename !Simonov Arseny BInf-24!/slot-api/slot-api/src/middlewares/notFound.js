// Срабатывает, если ни один маршрут не подошел
export function notFound(req, res) {
  res
    .status(404)
    .json({ message: `Маршрут ${req.method} ${req.path} не найден` });
}

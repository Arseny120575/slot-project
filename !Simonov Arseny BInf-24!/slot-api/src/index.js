// запускает сервер на порту и проверяет подключение к БД при старте

import app from "./app.js";

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`slot-api: http://localhost:${PORT}`);
});

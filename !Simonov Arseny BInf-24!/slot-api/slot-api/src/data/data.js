// Тестовые данные «Слота». Пока хранятся в памяти и сбрасываются при перезапуске.

export const organizations = [
  {
    id: 1,
    name: "Барбершоп «Борода»",
    city: "Москва",
    address: "ул. Тверская, 10",
    timezone: "Europe/Moscow",
  },
  {
    id: 2,
    name: "Салон красоты «Лаванда»",
    city: "Москва",
    address: "Ленинский пр., 45",
    timezone: "Europe/Moscow",
  },
  {
    id: 3,
    name: "Автосервис «Колесо»",
    city: "Новосибирск",
    address: "ул. Ватутина, 3",
    timezone: "Asia/Novosibirsk",
  },
];

export const services = [
  { id: 1, orgId: 1, name: "Мужская стрижка", durationMin: 45, price: 1500 },
  { id: 2, orgId: 1, name: "Стрижка бороды", durationMin: 30, price: 900 },
  { id: 3, orgId: 2, name: "Маникюр", durationMin: 60, price: 1800 },
  { id: 4, orgId: 2, name: "Окрашивание", durationMin: 120, price: 4500 },
  { id: 5, orgId: 3, name: "Шиномонтаж", durationMin: 40, price: 2000 },
];

export const masters = [
  {
    id: 1,
    orgId: 1,
    name: "Артём",
    specialization: "Барбер",
    serviceIds: [1, 2],
  },
  { id: 2, orgId: 1, name: "Игорь", specialization: "Барбер", serviceIds: [1] },
  {
    id: 3,
    orgId: 2,
    name: "Ольга",
    specialization: "Мастер маникюра",
    serviceIds: [3],
  },
  {
    id: 4,
    orgId: 2,
    name: "Марина",
    specialization: "Колорист",
    serviceIds: [4],
  },
  {
    id: 5,
    orgId: 3,
    name: "Сергей",
    specialization: "Автомеханик",
    serviceIds: [5],
  },
];

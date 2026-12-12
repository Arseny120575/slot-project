// бизнес-логика бронирования

import * as bookingsRepository from '../data/bookings.repository.js';
import * as slotsRepository from '../data/slots.repository.js';
import * as organizationsService from './organizations.service.js';
import * as servicesService from './services.service.js';
import * as mastersService from './masters.service.js';
import { ValidationError, NotFoundError, ConflictError} from '../errors/errors.js'; 

// Раздел 15.3: Функция проверки совместимости
async function validateSelection(orgId, serviceId, masterId) {
  await organizationsService.findById(orgId);
  
  const services = await servicesService.getByOrgId(orgId);
  const service = services.find(s => s.id === serviceId);
  if (!service) {
    throw new ValidationError('Услуга не принадлежит организации');
  }
  
  const masters = await mastersService.findAllByOrgId({ id: orgId });
  const master = masters.find(m => m.id === masterId);
  if (!master) {
    throw new ValidationError('Мастер не работает в организации');
  }
  
  if (!master.serviceIds.includes(serviceId)) {
    throw new ValidationError('Мастер не оказывает выбранную услугу');
  }
}

// Создание записи
export async function createBooking(data) {

  if (!data || !data.clientName || data.clientName.trim() === '') {
    throw new ValidationError('Имя клиента обязательно');
  }

  const { orgId, serviceId, masterId, slotId, clientName } = data;

  // Проверка совместимости
  await validateSelection(orgId, serviceId, masterId);

  // Получение временного интервала
  const slot = await slotsRepository.findById(slotId);
  if (!slot) {
    throw new NotFoundError('Временной интервал не найден');
  }

  // Интервал должен принадлежать мастеру
  if (slot.masterId != masterId) {
    throw new ValidationError('Интервал принадлежит другому мастеру');
  }

  // Запред на запись на прошедшее время
  if (new Date(slot.startsAt).getTime() <= Date.now()) {
    throw new ValidationError('Время записи уже наступило');
  }

  // 1.1 ПЕРВАЯ Проверка на наличие активной записи - ошибка ValidationError
  const existingBooking = await bookingsRepository.findConfirmedBySlotId(slotId);
  if (existingBooking) {
    throw new ValidationError('Временной интервал уже занят');
  }

  // 1.2 защита от гонки - ошибка ConflictError
  try {
    return await bookingsRepository.create({
      orgId, 
      serviceId, 
      masterId, 
      slotId, 
      clientName: clientName.trim(), 
      status: 'CONFIRMED'
    });
  } catch (error) {
    
    if (error.code === '23505') {
      throw new ConflictError('Временной интервал уже занят (╯°□°）╯');
    }

    throw error;
  }
}

// Отмена записи
export async function cancelBooking(id) {
  const booking = await bookingsRepository.findById(id);
  if (!booking) {
    throw new NotFoundError('Запись не найдена');
  }

  if (booking.status !== 'CONFIRMED') {
    throw new ValidationError('Запись уже отменена');
  }

  const slot = await slotsRepository.findById(booking.slotId);
  if (new Date(slot.startsAt).getTime() <= Date.now()) {
    throw new ValidationError('Время записи уже наступило');
  }

  return bookingsRepository.cancel(id);
}


// Получить все записи для теста
export async function getAllBookings() {
  return bookingsRepository.findAll();
}
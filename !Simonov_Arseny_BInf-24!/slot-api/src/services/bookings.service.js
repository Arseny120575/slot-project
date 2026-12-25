import * as bookingsRepository from '../data/bookings.repository.js';
import * as slotsRepository from '../data/slots.repository.js';
import * as organizationsService from './organizations.service.js';
import * as servicesService from './services.service.js';
import * as mastersService from './masters.service.js';
import {
  ValidationError,
  NotFoundError,
  ConflictError,
  ForbiddenError,
} from '../errors/errors.js';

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

export async function createBooking(data, currentUser) {
  if (!data || !data.clientName || data.clientName.trim() === '') {
    throw new ValidationError('Имя клиента обязательно');
  }

  const { orgId, serviceId, masterId, slotId, clientName } = data;

  await validateSelection(orgId, serviceId, masterId);

  const slot = await slotsRepository.findById(slotId);
  if (!slot) {
    throw new NotFoundError('Временной интервал не найден');
  }

  if (slot.masterId != masterId) {
    throw new ValidationError('Интервал принадлежит другому мастеру');
  }

  if (new Date(slot.startsAt).getTime() <= Date.now()) {
    throw new ValidationError('Время записи уже наступило');
  }

  const existingBooking = await bookingsRepository.findConfirmedBySlotId(slotId);
  if (existingBooking) {
    throw new ValidationError('Временной интервал уже занят');
  }

  try {
    return await bookingsRepository.create({
      orgId,
      serviceId,
      masterId,
      slotId,
      userId: currentUser.id,
      clientName: clientName.trim(),
      status: 'CONFIRMED',
    });
  } catch (error) {
    if (error.code === '23505') {
      throw new ConflictError('Временной интервал уже занят (╯°□°）╯');
    }
    throw error;
  }
}

export async function cancelBooking(id, currentUser) {
  const booking = await bookingsRepository.findById(id);
  if (!booking) {
    throw new NotFoundError('Запись не найдена');
  }

  if (booking.status !== 'CONFIRMED') {
    throw new ValidationError('Запись уже отменена');
  }

  if (currentUser.role === 'CLIENT' && booking.userId !== currentUser.id) {
    throw new ForbiddenError('Нельзя отменить запись другого клиента');
  }
  if (currentUser.role === 'ORG_ADMIN' && booking.orgId !== currentUser.orgId) {
    throw new ForbiddenError('Запись принадлежит другой организации');
  }

  const slot = await slotsRepository.findById(booking.slotId);
  if (new Date(slot.startsAt).getTime() <= Date.now()) {
    throw new ValidationError('Время записи уже наступило');
  }

  return bookingsRepository.cancel(id);
}

export async function getAllBookings() {
  return bookingsRepository.findAll();
}

export async function getOwnBookings(userId) {
  return bookingsRepository.findByUserId(userId);
}

export async function getOrganizationBookings(orgId) {
  return bookingsRepository.findByOrgId(orgId);
}
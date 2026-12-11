// HTTP-запросы на получение слотов, создание записи и её отмену


import * as bookingsService from '../services/bookings.service.js';
import * as slotsRepository from '../data/slots.repository.js';

// Создание записи
export async function create(req, res, next) {
  try {
    const booking = await bookingsService.createBooking(req.body);
    res.status(201).json(booking);
  } catch (error) {
    next(error); // Передаем ошибку в middleware обработчика ошибок
  }
}

// Отмена записи
export async function cancel(req, res, next) {
  try {
    const booking = await bookingsService.cancelBooking(req.params.id);
    res.status(200).json(booking);
  } catch (error) {
    next(error);
  }
}

// Получить свободные слоты мастера
export async function getSlots(req, res, next) {
  try {
    const masterId = req.params.masterId;
    const slots = await slotsRepository.findAvailableByMasterId(masterId);
    res.status(200).json(slots);
  } catch (error) {
    next(error);
  }
}



// Получить все записи для теста
export async function getAll(req, res, next) {
  try {
    const bookings = await bookingsService.getAllBookings();
    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
}
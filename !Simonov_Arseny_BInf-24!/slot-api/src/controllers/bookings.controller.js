import * as bookingsService from '../services/bookings.service.js';
import * as slotsRepository from '../data/slots.repository.js';

export async function create(req, res, next) {
  try {
    const booking = await bookingsService.createBooking(req.body, req.user);
    res.status(201).json(booking);
  } catch (error) {
    next(error);
  }
}

export async function cancel(req, res, next) {
  try {
    const booking = await bookingsService.cancelBooking(req.params.id, req.user);
    res.status(200).json(booking);
  } catch (error) {
    next(error);
  }
}

export async function getSlots(req, res, next) {
  try {
    const masterId = req.params.masterId;
    const slots = await slotsRepository.findAvailableByMasterId(masterId);
    res.status(200).json(slots);
  } catch (error) {
    next(error);
  }
}

export async function getAll(req, res, next) {
  try {
    const bookings = await bookingsService.getAllBookings();
    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
}

export async function getOwn(req, res, next) {
  try {
    const bookings = await bookingsService.getOwnBookings(req.user.id);
    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
}

export async function getOrganizationBookings(req, res, next) {
  try {
    const bookings = await bookingsService.getOrganizationBookings(req.user.orgId);
    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
}
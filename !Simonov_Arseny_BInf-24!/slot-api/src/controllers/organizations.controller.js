// запросы на получение списка организаций и одной организации по id

import * as mastersService from "../services/masters.service.js";
import * as organizationsService from "../services/organizations.service.js";
import * as servicesService from '../services/services.service.js';

// GET /api/organizations?city=Москва
export async function getAll(req, res) {
  const organizations = await organizationsService.findAll({ city: req.query.city });
  res.json(organizations);
}

// GET /api/organizations/:id
export async function getById(req, res) {
  const organization = await organizationsService.findById(Number(req.params.id));
  res.json(organization);
}

export async function getServicesByOrgId(req, res) {
    try {
        const { id } = req.params;
        
        // Находим организацию по ID
        const organization = await organizationsService.findById(id);
        if (!organization) {
            return res.status(404).json({ message: 'Организация не найдена' });
        }
        
        // Вызываем функцию напрямую из импорта
        const services = await servicesService.getByOrgId(id);
        
        
        res.json(services);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

export async function getMastersByOrgId(req, res) {
  const organization = await organizationsService.findById(Number(req.params.id));
  const masters = await mastersService.findAllByOrgId(organization);
  res.json(masters);
}

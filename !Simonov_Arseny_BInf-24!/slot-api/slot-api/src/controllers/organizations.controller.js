import * as mastersService from "../services/masters.service.js";
import * as organizationsService from "../services/organizations.service.js";
import * as servicesService from "../services/services.service.js";

// GET /api/organizations?city=Москва
export function getAll(req, res) {
  const organizations = organizationsService.findAll({ city: req.query.city });
  res.json(organizations);
}

// GET /api/organizations/:id
export function getById(req, res) {
  const organization = organizationsService.findById(Number(req.params.id));
  res.json(organization);
}

export function getServicesByOrgId(req, res) {
  const organization = organizationsService.findById(Number(req.params.id));
  const services = servicesService.findAllByOrgId(organization);
  res.json(services);
}

export function getMastersByOrgId(req, res) {
  const organization = organizationsService.findById(Number(req.params.id));
  const masters = mastersService.findAllByOrgId(organization);
  res.json(masters);
}

import { services } from "../data/data.js";

export function findAllByOrgId(org) {
  if (!org) return notFound(res, "Организация не найдена");

  return services.filter((s) => s.orgId === org.id);
}

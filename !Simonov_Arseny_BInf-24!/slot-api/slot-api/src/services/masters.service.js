import { masters } from "../data/data.js";

export function findAllByOrgId(org) {
  if (!org) return notFound(res, "Организация не найдена");

  const result = masters.filter((m) => m.orgId === org.id);
  return result;
}

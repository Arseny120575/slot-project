import { useEffect, useState } from 'react';
import { getOrganizations } from '../modules/catalog/catalogApi.js';
import OrganizationList from '../modules/catalog/components/OrganizationList.jsx';
import RequestState from '../components/RequestState.jsx';

export default function CatalogPage() {
  const [city, setCity] = useState('');
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    getOrganizations(city, controller.signal)
      .then(data => { if (!controller.signal.aborted) setOrganizations(data); })
      .catch(err => { if (!controller.signal.aborted) setError(err); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [city, attempt]);

  return <>
    <section className="hero"><span className="eyebrow">Каталог услуг</span>
      <h1>Найдите своего специалиста</h1>
      <p>Выберите организацию, услугу и мастера. Данные загружаются из API «Слота».</p>
    </section>
    <div className="toolbar"><h2>Организации</h2><label>Город
      <select value={city} onChange={event => { setLoading(true); setCity(event.target.value); }}>
        <option value="">Все города</option><option>Москва</option><option>Новосибирск</option>
      </select></label></div>
    <RequestState loading={loading} error={error} empty={!organizations.length}
      emptyText="В этом городе нет организаций" onRetry={() => setAttempt(n => n + 1)}>
      <OrganizationList organizations={organizations} />
    </RequestState>
  </>;
}

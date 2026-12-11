import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getOrganization, getServices, getMasters } from '../modules/catalog/catalogApi.js';
import RequestState from '../components/RequestState.jsx';
import ServiceList from '../modules/catalog/components/ServiceList.jsx';
import MasterList from '../modules/catalog/components/MasterList.jsx';
import BookingPanel from '../modules/booking/BookingPanel.jsx'; // ДОБАВЛЕН ИМПОРТ

// key сбрасывает состояние при переходе к другой организации.
export default function OrganizationPage() {
  const { id } = useParams();
  return <OrganizationDetails key={id} id={id} />;
}

function OrganizationDetails({ id }) {
  const [organization, setOrganization] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);
  
  const [serviceId, setServiceId] = useState(null);
  const [masters, setMasters] = useState([]);
  const [masterId, setMasterId] = useState(null);
  const [mastersLoading, setMastersLoading] = useState(false);
  const [mastersError, setMastersError] = useState(null);
  const [mastersAttempt, setMastersAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    Promise.all([getOrganization(id, controller.signal), getServices(id, controller.signal)])
      .then(([org, list]) => { if (!controller.signal.aborted) { setOrganization(org); setServices(list); } })
      .catch(err => { if (!controller.signal.aborted) setError(err); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });

    return () => controller.abort();
  }, [id, attempt]);

  useEffect(() => {
    if (serviceId === null) return;
    const controller = new AbortController();
    
    setMastersLoading(true);
    setMastersError(null);

    getMasters(id, serviceId, controller.signal)
      .then(list => { if (!controller.signal.aborted) setMasters(list); })
      .catch(err => { if (!controller.signal.aborted) setMastersError(err); })
      .finally(() => { if (!controller.signal.aborted) setMastersLoading(false); });

    return () => controller.abort();
  }, [id, serviceId, mastersAttempt]);

  function selectService(nextId) {
    if (nextId === serviceId) return;
    setServiceId(nextId);
    setMasterId(null);
    setMasters([]);
    setMastersError(null);
    setMastersLoading(true);
  }

  const selectedService = services.find(s => s.id === serviceId);
  const selectedMaster = masters.find(m => m.id === masterId);

  return (
    <>
      <Link className="back" to="/">Все организации</Link>
      <RequestState loading={loading} error={error} onRetry={() => setAttempt(n => n + 1)}>
        {organization && (
          <>
            <section className="hero compact"><span className="eyebrow">{organization.city}</span>
              <h1>{organization.name}</h1><p>{organization.address}</p></section>
            <div className="steps">
              <section className="panel"><span className="eyebrow">Шаг 1</span><h2>Выберите услугу</h2>
                <RequestState empty={!services.length} emptyText="В организации пока нет услуг">
                  <ServiceList services={services} selectedId={serviceId} onSelect={selectService} />
                </RequestState>
              </section>
              <section className="panel"><span className="eyebrow">Шаг 2</span><h2>Выберите мастера</h2>
                {serviceId === null ? <div className="notice">Сначала выберите услугу</div> :
                  <RequestState loading={mastersLoading} error={mastersError} empty={!masters.length}
                    emptyText="Нет мастеров для этой услуги" onRetry={() => setMastersAttempt(n => n + 1)}>
                    <MasterList masters={masters} selectedId={masterId} onSelect={setMasterId} />
                  </RequestState>
                }
              </section>
            </div>
            
            {selectedService && selectedMaster && !mastersLoading && !mastersError && (
              <section className="summary">
                <span className="eyebrow">Ваш выбор</span>
                <h2>{selectedService.name} · {selectedMaster.name}</h2>
                <BookingPanel 
                  orgId={id} 
                  serviceId={serviceId} 
                  masterId={masterId} 
                  serviceName={selectedService.name}
                  masterName={selectedMaster.name}
                />
              </section>
            )}
          </>
        )}
      </RequestState>
    </>
  );
}
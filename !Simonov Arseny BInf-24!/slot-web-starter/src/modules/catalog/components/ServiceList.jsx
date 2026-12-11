// Задание 1. Используйте OrganizationList.jsx как образец.
//export default function ServiceList({ services, selectedId, onSelect }) {
//  return <p>TODO: вывести {services.length} услуг и обработать выбор.</p>;
//}


function ServiceList(props) {
  const { services, selectedId, onSelect } = props;

  if (!services || services.length === 0) {
    return <p>Услуги не найдены</p>;
  }

  return (
    <div className="choices">
      {services.map(function(service) {
        const isSelected = selectedId === service.id;
        
        let buttonClassName = "choice";
        if (isSelected) {
          buttonClassName = "choice selected";
        }

        return (
          <button
            key={service.id}
            className={buttonClassName}
            onClick={function() { onSelect(service.id); }}
          >
            {service.name} - {service.durationMin} мин. - {service.price} р
          </button>
        );
      })}
    </div>
  );
}

export default ServiceList;
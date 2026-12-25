import { Link } from 'react-router-dom';

function OrganizationList(props) {
  const { organizations } = props;

  if (!organizations || organizations.length === 0) {
    return <p>Организации не найдены</p>;
  }

  return (
    <div className="cards">
      {organizations.map(function(org) {
        // Формируем ссылку на конкретную организацию
        const linkPath = '/organizations/' + org.id;

        return (
          <article className="card" key={org.id}>
            <span className="eyebrow">{org.city}</span>
            <h2>{org.name}</h2>
            <p>{org.address}</p>
            <Link className="primary" to={linkPath}>
              Посмотреть услуги (☞ﾟヮﾟ)☞
            </Link>
          </article>
        );
      })}
    </div>
  );
}

export default OrganizationList;
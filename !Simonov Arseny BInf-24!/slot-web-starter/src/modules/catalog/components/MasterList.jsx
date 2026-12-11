// Задание 2. Покажите имя и специализацию мастера.
// export default function MasterList({ masters, selectedId, onSelect }) {
//  return <p>TODO: вывести {masters.length} мастеров и обработать выбор.</p>;
//}

function MasterList(props) {
  const { masters, selectedId, onSelect } = props;                  //organi..Page.jsx

  if (!masters || masters.length === 0) {                              //защита от не существует,пустая,неопределенная    //если в масиве ноль элементов
    return <p>Мастера не найдены</p>;
  }

  return (
    <div className="choices">
      {masters.map(function(master) {                                                    //.map() - это встроенный метод массива. Он берет массив masters и по очереди перебирает каждый объект в нем.
        const isSelected = selectedId === master.id;
        
        let buttonClassName = "choice";         //из папки styles
        if (isSelected) {
          buttonClassName = "choice selected";              //из папки styles
        }

        return (
          <button
            key={master.id}
            className={buttonClassName}
            onClick={function() { onSelect(master.id); }}
          >
          🙎‍♂️ {master.name} - {master.specialization}
          </button>
        );
      })}
    </div>
  );
}

export default MasterList;
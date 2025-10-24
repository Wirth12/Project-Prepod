import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

function EquipmentDetail() {
  const { id } = useParams();
  const [equipment, setEquipment] = useState(null);

  useEffect(() => {
    fetch('https://recensa.ru/api/equipments/')
      .then((response) => response.json())
      .then((data) => {
        const foundEquipment = data.find((item) => item.id === parseInt(id));
        setEquipment(foundEquipment);
      })
      .catch((error) => console.error('Ошибка при загрузке данных:', error));
  }, [id]);

  if (!equipment) return <div>Загрузка...</div>;

  return (
    <div className="equipment-detail">
      <h2>{equipment.name}</h2>
      <img
        src={equipment.image_card}
        alt={equipment.image_card_alt}
        title={equipment.image_card_alt}
      />
      <div dangerouslySetInnerHTML={{ __html: equipment.description }} />
    </div>
  );
}

export default EquipmentDetail;
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function EquipmentSection() {
  const [equipments, setEquipments] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    fetch('https://recensa.ru/api/equipments/')
      .then((response) => response.json())
      .then((data) => setEquipments(data))
      .catch((error) => console.error('Ошибка при загрузке данных:', error));
  }, []);

  const handleViewAll = () => {
    setVisibleCount(equipments.length);
  };

  return (
    <div className="equipment-section">
      <h2>ОБОРУДОВАНИЕ</h2>
      <div className="equipment-grid">
        {equipments.slice(0, visibleCount).map((equipment) => (
          <Link
            key={equipment.id}
            to={`/equipment/${equipment.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="equipment-card">
              <img
                src={equipment.image_card}
                alt={equipment.image_card_alt}
                title={equipment.image_card_alt}
              />
              <div className="equipment-card-content">
                <h3>{equipment.name}</h3>
                <p>{equipment.description_short}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {visibleCount < equipments.length && (
        <button className="view-all-btn" onClick={handleViewAll}>
          СМОТРЕТЬ ВСЕ
        </button>
      )}
    </div>
  );
}

export default EquipmentSection;
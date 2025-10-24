import { Routes, Route } from 'react-router-dom';
import EquipmentSection from './components/EquipmentSection';
import EquipmentDetail from './components/EquipmentDetail';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<EquipmentSection />} />
        <Route path="/equipment/:id" element={<EquipmentDetail />} />
      </Routes>
    </div>
  );
}

export default App;
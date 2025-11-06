import { FaUser, FaBell, FaCog } from 'react-icons/fa';
import { useNotify } from '../utils/hooks';

export default function IconPanel() {
  const notify = useNotify();

  const handleClick = (type) => {
    switch (type) {
      case 'user':
        notify.info('👤 Перехід до профілю');
        break;
      case 'bell':
        notify.success('🔔 Нове сповіщення');
        break;
      case 'settings':
        notify.warning('⚙️ Налаштування відкрито');
        break;
      default:
        notify.error('❌ Невідома дія');
    }
  };

  return (
    <div className="panel">
      <FaUser size={32} onClick={() => handleClick('user')} style={{ cursor: 'pointer' }} />
      <FaBell size={32} onClick={() => handleClick('bell')} style={{ cursor: 'pointer' }} />
      <FaCog size={32} onClick={() => handleClick('settings')} style={{ cursor: 'pointer' }} />
    </div>
  );
}
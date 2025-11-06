import { useNotify } from '../utils/hooks';

export default function ToastNotification() {
  const notify = useNotify();

  return (
    <div className="panel">
      <button onClick={() => notify.success('✅ Успішна дія!')}>
        Показати сповіщення
      </button>
    </div>
  );
}
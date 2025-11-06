import { useState, useEffect } from 'react';
import { useIdleTimer } from 'react-idle-timer';
import { toast } from 'react-toastify';

export default function IdleTimerComponent() {
  const TIMEOUT = 5000;
  const [remaining, setRemaining] = useState(TIMEOUT / 1000);
  const [lastActive, setLastActive] = useState(Date.now());

  const handleIdle = () => {
    toast.warning('⚠️ Ви неактивні понад 5 секунд!');
  };

  const { reset } = useIdleTimer({
    timeout: TIMEOUT,
    onIdle: handleIdle,
    onActive: () => setLastActive(Date.now()),
    debounce: 250,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - lastActive) / 1000);
      setRemaining(Math.max(5 - elapsed, 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [lastActive]);

  return (
    <div className="panel">
      <p>⏳ До спрацювання таймера: <strong>{remaining}</strong> сек</p>
      <button onClick={() => {
        reset();
        setLastActive(Date.now());
        toast.info('🔄 Таймер скинуто вручну');
      }}>
        Скинути таймер
      </button>
    </div>
  );
}
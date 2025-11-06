import { useIdleTimer } from 'react-idle-timer';
import { toast } from 'react-toastify';

export const useIdleWarning = (timeout = 5000) => {
  useIdleTimer({
    timeout,
    onIdle: () => toast.warning('⚠️ Ви неактивні понад 5 секунд!'),
    debounce: 500,
  });
};

export const useNotify = () => {
  return {
    success: (msg) => toast.success(`✅ ${msg}`),
    error: (msg) => toast.error(`❌ ${msg}`),
    warning: (msg) => toast.warning(`⚠️ ${msg}`),
    info: (msg) => toast.info(`ℹ️ ${msg}`),
  };
};
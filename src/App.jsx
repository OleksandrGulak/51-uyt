import './index.css';
import IconPanel from './components/IconPanel';
import ToastNotification from './components/ToastNotification';
import IdleTimerComponent from './components/IdleTimerComponent';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div className="container">
      <h1>🚀 React Enhanced Dashboard</h1>
      <IconPanel />
      <ToastNotification />
      <IdleTimerComponent />
      <ToastContainer />
    </div>
  );
}

export default App;
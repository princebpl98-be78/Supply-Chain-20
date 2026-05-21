import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'sonner';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <Router>
      <Toaster position="top-right" theme="dark" richColors />
      <AppRoutes />
    </Router>
  );
}

export default App;

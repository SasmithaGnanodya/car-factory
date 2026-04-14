import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import UsedCars from './pages/UsedCars';
import CarDetail from './pages/CarDetail';
import ServiceMaintenance from './pages/ServiceMaintenance';
import TransportServices from './pages/TransportServices';
import Financing from './pages/Financing';
import Contact from './pages/Contact';
import { Toaster } from '@/components/ui/sonner';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/used-cars" element={<UsedCars />} />
          <Route path="/vehicle/:id" element={<CarDetail />} />
          <Route path="/service" element={<ServiceMaintenance />} />
          <Route path="/transport" element={<TransportServices />} />
          <Route path="/financing" element={<Financing />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
      <Toaster />
    </Router>
  );
}

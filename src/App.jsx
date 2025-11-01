import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import ProductDetail from './pages/ProductDetail';
// Import the service pages
import HardwareSolutions from './pages/services/HardwareSolutions';
import SoftwareSolutions from './pages/services/SoftwareSolutions';
import CloudServices from './pages/services/CloudServices';
import ERPSolutions from './pages/services/ERPSolutions';
import ITConsulting from './pages/services/ITConsulting';

function App() {
  const { theme, componentMounted } = useTheme();

  if (!componentMounted) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200 ${theme}`}>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/:productId" element={<ProductDetail />} />
            
            {/* Service Pages Routes */}
            <Route path="services/hardware-solutions" element={<HardwareSolutions />} />
            <Route path="services/software-solutions" element={<SoftwareSolutions />} />
            <Route path="services/cloud-services" element={<CloudServices />} />
            <Route path="services/erp-solutions" element={<ERPSolutions />} />
            <Route path="services/it-consulting" element={<ITConsulting />} />
            
            {/* 404 Fallback */}
            <Route path="*" element={
              <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">Page not found</p>
                  <a 
                    href="/" 
                    className="btn-primary px-6 py-3 rounded-lg"
                  >
                    Go Home
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
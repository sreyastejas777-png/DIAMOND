import { Routes, Route, useNavigate } from 'react-router-dom';
import { useState, useEffect, lazy, Suspense } from 'react';
import Layout from './layout/Layout';
import LoadingScreen from './components/LoadingScreen';
import { RouteSkeleton } from './components/Skeletons';

// Eagerly load Home for instant first paint; lazy-load secondary routes for faster mobile startup
import Home from './pages/Home';
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Gallery = lazy(() => import('./pages/Gallery'));
const About = lazy(() => import('./pages/About'));
const Technology = lazy(() => import('./pages/Technology'));
const AwardsAndAchievements = lazy(() => import('./pages/AwardsAndAchievements'));
const WorkingProcess = lazy(() => import('./pages/WorkingProcess'));
const Contact = lazy(() => import('./pages/Contact'));
const GetQuote = lazy(() => import('./pages/GetQuote'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));

// Redirect helper to route /applications to /technology#applications
function ApplicationsRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate('/technology#applications', { replace: true });
  }, [navigate]);
  return null;
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Unmount the loading screen right after the 1450ms progress + brief completion pulse
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1750);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen show={isLoading} />
      <Suspense fallback={<RouteSkeleton />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/applications" element={<ApplicationsRedirect />} />
            <Route path="/awards" element={<AwardsAndAchievements />} />
            <Route path="/awards-and-achievements" element={<AwardsAndAchievements />} />
            <Route path="/process" element={<WorkingProcess />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/quote" element={<GetQuote />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;

import { useEffect } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import Footer from './components/Footer';
import PillNavbar from './components/PillNavbar';
import QuoteDrawer from './components/QuoteDrawer';
import { QuoteProvider } from './context/QuoteContext';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Policy from './pages/Policy';
import ProductDetail from './pages/ProductDetail';
import Products from './pages/Products';
import Resources from './pages/Resources';
import { PRODUCT_BY_SLUG } from './data/siteConfig';

const PAGE_TITLES = {
  '/': 'Rohit Enterprises | Medical Textile Converting, Rajapalayam',
  '/about': 'About Rohit Enterprises | Medical Textile Converting Since 2014',
  '/products': 'Products | Gauze, Cotton, Bandages & Kits — Rohit Enterprises',
  '/resources': 'Resources & Standards | Rohit Enterprises',
  '/contact': 'Contact & Bulk Quotes | Rohit Enterprises',
  '/policy': 'Policies — Privacy, Terms & Cookies | Rohit Enterprises',
};

const NOT_FOUND_TITLE = 'Page Not Found (404) | Rohit Enterprises';

function getPageTitle(pathname) {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  if (pathname.startsWith('/products/')) {
    const slug = pathname.slice('/products/'.length).replace(/\/+$/, '');
    const product = PRODUCT_BY_SLUG.get(slug);
    if (product) {
      return `${product.name} | Specifications — Rohit Enterprises`;
    }
  }
  return NOT_FOUND_TITLE;
}

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = getPageTitle(pathname);
  }, [pathname]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const behavior = reduceMotion ? 'auto' : 'smooth';

    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior, block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <QuoteProvider>
        <RouteEffects />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <PillNavbar />
        <main id="main-content" className="site-main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/policy" element={<Policy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <QuoteDrawer />
      </QuoteProvider>
    </BrowserRouter>
  );
}


import { Suspense, lazy, useEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import './App.scss';
import { initializeCartIntegration } from './integrations/cart-integration';

const Header = lazy(() => import('header/Header'));

const Footer = lazy(() => import('footer/Footer'));

const ProductList = lazy(
  () => import('product/Product')
);

const CartPage = lazy(
  () => import('cart/CartPage')
);

const Home = () => (
  <main className="home-page">
    <h1>Welcome to Shop</h1>

    <p>
      Discover amazing products at great prices.
    </p>

    <a href="/products">
      Explore Products
    </a>
  </main>
);

const NotFound = () => (
  <main className="home-page">
    <h1>404 - Page not found</h1>
  </main>
);

const App = () => {
  useEffect(() => initializeCartIntegration(), []);

  return (
    <BrowserRouter>

      <div className="app-shell">

        <Suspense fallback={<div>Loading Header...</div>}>
          <Header siteName="My Shop" />
        </Suspense>

        <main className="app-content">

          <Suspense fallback={<div>Loading Page...</div>}>

            <Routes>
              <Route path="/" element={<Home />} />

              <Route
                path="/products"
                element={<ProductList />}
              />

              <Route
                path="/cart"
                element={<CartPage />}
              />

              <Route
                path="*"
                element={<NotFound />}
              />
            </Routes>

          </Suspense>

        </main>

        <Suspense fallback={<div>Loading Footer...</div>}>
          <Footer />
        </Suspense>

      </div>

    </BrowserRouter>
  );
};

export default App;

import React, { Suspense, lazy, useEffect, useState } from 'react';
import { PresenceContext } from 'framer-motion';
import { Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import ScrollToTop from './StateManagement/ScrollToTop';

// --- Auth Imports ---
import { AuthProvider } from './Context/AuthContext';
import { CurrencyProvider } from './Context/CurrencyContext';
import RequireAuth from './Context/RequireAuht';
import RequireAdmin from './Context/RequireAdmin';
import RequireSubAdmin from './Context/RequireSubAdmin';
import RequireUser from './Context/RequireUser';

// --- Components (Eager Load) ---
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import { useAuth } from './Context/AuthContext';

import LoadingSpinner from './Components/LoadingSpinner';

// --- Floating widgets: loaded after the page itself, never part of the HTML ---
const Chatbot = lazy(() => import('./Chatbot/Chatbot'));
const LiveChatWidget = lazy(() => import('./Chatbot/LiveChatWidget'));
const Whatsapp = lazy(() => import('./Chatbot/Whatsapp'));

// --- Pages (Lazy Load) ---
const Home = lazy(() => import('./Pages/Home'));
const About = lazy(() => import('./Pages/About'));
const FilePorocessing = lazy(() => import('./Pages/FilePorocessing'));
const Contact = lazy(() => import('./Pages/Contact'));
const Visas = lazy(() => import('./Pages/Visas'));
const HajandUmmrah = lazy(() => import('./Pages/HajandUmmrah'));
const CountryPage = lazy(() => import('./Pages/Countrypage'));
const Packages = lazy(() => import('./Pages/Packages'));
const NotFound = lazy(() => import('./Pages/NotFound'));
const PrivacyPolicyPage = lazy(() => import('./Pages/PrivacyPolicyPage'));
const Reviews = lazy(() => import('./Pages/Reviews'));
const LegacyCountryRedirect = lazy(() => import('./Pages/LegacyCountryRedirect'));
const BlogIndex = lazy(() => import('./Pages/BlogIndex'));
const BlogPost = lazy(() => import('./Pages/BlogPost'));

// --- Auth Pages ---
const Login = lazy(() => import('./Authentication/Login'));
const Signup = lazy(() => import('./Authentication/Signup'));

// --- User Dashboard ---
const UserDashboard = lazy(() => import('./Pages/UserDashboard'));

// --- Booking & Payments ---
const HandlePurchase = lazy(() => import('./Pages/HandlePurchase'));
const BookingConfirmation = lazy(() => import('./Pages/BookingConfirmation'));
const AlfaPayment = lazy(() => import('./Components/AlfaPayment'));
const PaymentReturn = lazy(() => import('./Pages/PaymentReturn'));

// --- Admin Pages ---
const AdminLogin = lazy(() => import('./Pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./Pages/AdminDashboard'));
const SubAdminPanel = lazy(() => import('./Pages/SubAdminPanel'));
const RevenueDetails = lazy(() => import('./Pages/RevenueDetails'));

// --- Visa Application Pages ---
const ApplyVisa = lazy(() => import('./Pages/ApplyVisa'));
const VisaPayment = lazy(() => import('./Pages/VisaPayment'));
const UmrahPayment = lazy(() => import('./Pages/UmrahPayment'));
const VisaConfirmation = lazy(() => import('./Pages/VisaConfirmation'));

function SupportWidget() {
  const { currentUser } = useAuth();
  return currentUser ? <LiveChatWidget /> : <Chatbot />;
}

// The first page view is server-rendered HTML that is already visible, so its
// entrance animations are skipped (they would hide text that is on screen).
// Pages opened by in-app navigation afterwards animate as before.
const SKIP_ENTRANCE = {
  id: 'first-view', initial: false, isPresent: true, custom: undefined,
  register: () => () => {}, onExitComplete: () => {},
};
// Must stay an object: framer-motion runs different hooks when the context is null.
const PLAY_ENTRANCE = { ...SKIP_ENTRANCE, initial: undefined };

function App() {
  const location = useLocation();
  const [firstPath] = useState(location.pathname);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!hasNavigated && location.pathname !== firstPath) setHasNavigated(true);
  const isAdminRoute =
  location.pathname.startsWith('/admin') ||
  location.pathname.startsWith('/subadmin');

  return (
    <PresenceContext.Provider value={hasNavigated ? PLAY_ENTRANCE : SKIP_ENTRANCE}>
      <CurrencyProvider>
        <AuthProvider>
          <ScrollToTop />
          {!isAdminRoute && <Navbar />}

          <Suspense fallback={<div className="h-screen flex items-center justify-center"><LoadingSpinner /></div>}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/fileprocessing" element={<FilePorocessing />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/visas" element={<Visas />} />
              <Route path="/haj" element={<HajandUmmrah />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage key="privacy" doc="privacy" />} />
              <Route path="/terms-of-service" element={<PrivacyPolicyPage key="terms" doc="terms" />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/visa/:country" element={<CountryPage />} />
              <Route path="/countries/:country" element={<LegacyCountryRedirect />} />

              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* User Dashboard */}
              <Route
                path="/dashboard"
                element={
                  <RequireUser>
                    <UserDashboard />
                  </RequireUser>
                }
              />

              {/* Package & Purchase Routes */}
              <Route path="/packages" element={<Packages />} />
              <Route
                path="/purchase"
                element={
                  <RequireAuth>
                    <HandlePurchase />
                  </RequireAuth>
                }
              />

              {/* Payment Flow Routes */}
              <Route path="/paypage" element={<AlfaPayment />} />

              {/* IMPORTANT: Bank Alfalah redirects here after payment */}
              <Route path="/payment-return" element={<PaymentReturn />} />

              {/* Final confirmation page (after PaymentReturn processes everything) */}
              {/* Final confirmation page (after PaymentReturn processes everything) */}
              <Route path="/bookingconfirmation" element={<BookingConfirmation />} />

              {/* --- VISA APPLICATION ROUTES --- */}
              <Route path="/apply-visa" element={<ApplyVisa />} />
              <Route path="/visa-payment" element={<VisaPayment />} />
              <Route path="/umrah-payment" element={<UmrahPayment />} />
              <Route path="/visa-confirmation" element={<VisaConfirmation />} />

              {/* --- ADMIN AUTH ROUTES --- */}
              <Route path="/admin/login" element={<AdminLogin />} />

              <Route
                path="/admin/dashboard"
                element={
                  <RequireAdmin>
                    <AdminDashboard />
                  </RequireAdmin>
                }
              />

              <Route
                path="/admin/revenue"
                element={
                  <RequireAdmin>
                    <RevenueDetails />
                  </RequireAdmin>
                }
              />

              {/* --- SUB-ADMIN ROUTES --- */}
              <Route
                path="/subadmin/dashboard"
                element={
                  <RequireSubAdmin>
                    <SubAdminPanel />
                  </RequireSubAdmin>
                }
              />

              <Route
                path="/subadmin/revenue"
                element={
                  <RequireSubAdmin>
                    <RevenueDetails />
                  </RequireSubAdmin>
                }
              />

              {/* 404 Catch All */}
              <Route path="*" element={<NotFound />} />

            </Routes>
          </Suspense>

          {!isAdminRoute && (
            <>
              <Footer />
              {mounted && (
                <Suspense fallback={null}>
                  <SupportWidget />
                  <Whatsapp />
                </Suspense>
              )}
            </>
          )}

        </AuthProvider>
      </CurrencyProvider>
    </PresenceContext.Provider>
  );
}

export default App;
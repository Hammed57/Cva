import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const NewsPage = lazy(() => import("./pages/NewsPage"));
const NewsDetail = lazy(() => import("./pages/NewsDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <Router>
      <div className="site-shell">
        <Navbar />
        <main className="site-main">
          <Suspense
            fallback={
              <div className="loading-state-container">Loading page...</div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:slug" element={<NewsDetail />} />
              <Route path="/contact" element={<Contact />} />

              {/* Legacy route redirects so existing links never break */}
              <Route
                path="/ourbusinesses"
                element={<Navigate to="/services" replace />}
              />
              <Route
                path="/agriculture"
                element={<Navigate to="/services#production-systems" replace />}
              />
              <Route
                path="/foodprocessing"
                element={<Navigate to="/services#value-addition" replace />}
              />
              <Route
                path="/logistics"
                element={<Navigate to="/services#value-addition" replace />}
              />
              <Route
                path="/construction"
                element={<Navigate to="/services#agricultural-project-development" replace />}
              />
              <Route
                path="/capacitydevelopment"
                element={<Navigate to="/services#business-advisory" replace />}
              />
              <Route path="/blog" element={<Navigate to="/news" replace />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

import { useEffect } from "react";
import "./index.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Legal from "./components/Legal";
import Admin from "./components/Admin";
import Contact from "./components/Contact";
import FinancialServices from "./components/FinancialServices";
import Development from "./components/Development";
import ServiceDetails from "./components/ServiceDetails";
import { AnimatePresence } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Ensure CSS is imported
import WhatsAppIcon from "./components/WhatsAppIcon";
import Header from "./components/Header";
import Footer from "./components/Footer";
import RouteSeo from "./components/RouteSeo";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  return (
    <Router>
      <div className="relative min-h-screen flex flex-col">
        <RouteSeo />
        <Header />
        
        {/* 2. Main Content Area with Route Animations */}
        <div className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/legal" element={<Legal />} />
              <Route path="/courses/*" element={<Navigate to="/" replace />} />
              <Route path="/admin" element={<Admin />} />
              <Route
                path="/privacy"
                element={<Navigate to="/legal#privacy" replace />}
              />
              <Route
                path="/terms"
                element={<Navigate to="/legal#terms" replace />}
              />
              <Route path="/services" element={<Navigate to="/" replace />} />
              <Route path="/contact" element={<Contact />} />
              <Route
                path="/services/financialServices"
                element={<FinancialServices />}
              />
              <Route path="/services/development" element={<Development />} />
              <Route
                path="/services/digital-presence"
                element={
                  <ServiceDetails
                    eyebrow="Digital presence"
                    title="Build a Stronger Digital Presence"
                    description="Make it easier for customers to discover your business and understand what you offer with consistent, thoughtful support across your digital channels."
                    services={[
                      {
                        title: "Website Content & Updates",
                        description:
                          "Keep key pages, business information, and offers current across your website.",
                      },
                      {
                        title: "Search Visibility",
                        description:
                          "Improve on-page content and business details to help customers find you online.",
                      },
                      {
                        title: "Business Profiles",
                        description:
                          "Keep your digital profiles accurate, complete, and consistent with your brand.",
                      },
                      {
                        title: "Digital Content Support",
                        description:
                          "Plan and update useful content that clearly communicates your services.",
                      },
                    ]}
                  />
                }
              />
              <Route
                path="/services/ecommerce-management"
                element={
                  <ServiceDetails
                    eyebrow="E-commerce management"
                    title="E-commerce Management"
                    description="Keep your online store accurate, organized, and ready to serve customers with reliable day-to-day content and catalog support."
                    services={[
                      {
                        title: "Product Catalog Updates",
                        description:
                          "Add and maintain product descriptions, images, categories, and pricing information.",
                      },
                      {
                        title: "Store Content Management",
                        description:
                          "Update banners, promotions, store pages, and other customer-facing content.",
                      },
                      {
                        title: "Order & Inventory Coordination",
                        description:
                          "Support routine order and inventory record updates to keep store information organized.",
                      },
                      {
                        title: "Store Quality Checks",
                        description:
                          "Review key product and shopping pages for accuracy and a consistent customer experience.",
                      },
                    ]}
                  />
                }
              />
              <Route
                path="/services/custom-erp-apps"
                element={
                  <ServiceDetails
                    eyebrow="Custom business software"
                    title="Custom ERP & Apps"
                    description="Build business software around your actual workflow instead of forcing your team to adapt to generic tools. Sharp GBS develops secure ERP systems, internal dashboards, mobile apps, and web applications for growing businesses."
                    services={[
                      {
                        title: "Custom ERP Development",
                        description:
                          "Plan and build role-based ERP modules for sales, accounts, inventory, purchasing, staff, and operations.",
                      },
                      {
                        title: "Business Process Automation",
                        description:
                          "Replace repetitive spreadsheets and manual steps with approvals, alerts, reporting, and connected workflows.",
                      },
                      {
                        title: "Mobile & Web Apps",
                        description:
                          "Create practical customer-facing or internal apps for Android, mobile web, desktop, and browser-based use.",
                      },
                      {
                        title: "Integrations & Support",
                        description:
                          "Connect your software with payment, billing, email, inventory, reporting, and other existing business systems.",
                      },
                    ]}
                  />
                }
              />
            </Routes>
          </AnimatePresence>
        </div>

        {/* 3. Global Footer */}
        <Footer />

        {/* 4. Persistent Floating Elements */}
        <WhatsAppIcon />
        
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          draggable
          limit={3}
        />
      </div>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

// Website Components
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import KnowMore from "./components/pages/KnowMore/KnowMore";
import PrivacyPolicy from "./components/pages/ExtraPages/PrivacyPolicy";
import TermsConditions from "./components/pages/ExtraPages/TermsConditions";
import TenderCoconutWater from "./components/pages/TenderCoconutWater/TenderCoconutWater";

// Admin Components
import Login from "./admin/Login";
import Protected from "./admin/Protected";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import CmsEditor from "./admin/CmsEditor";
import CmsHero from "./admin/CmsHero";
import CmsSlider from "./admin/cms/CmsSlider";
import CmsStory from "./admin/cms/CmsStory";
import CmsProductSection from "./admin/cms/CmsProductSection";
import AdminCertificationEditor from "./admin/cms/CertificationEditor";
import AdminTestimonialsEditor from "./admin/cms/TestimonialsEditor";
import AdminBenefitsEditor from "./admin/cms/BenefitsEditor";
import AdminHighlightEditor from "./admin/cms/HighlightEditor";
import CmsContactMessages from "./admin/cms/CmsContactMessages";
import CmsContactInfo from "./admin/cms/CmsContactInfo";
import CmsVisionValuesEditor from "./admin/cms/CmsVisionValuesEditor";
import CmsProductEditor from "./admin/cms/CmsProductEditor";
import CmsStoryEditor from "./admin/cms/CmsStoryEditor";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ========== PUBLIC WEBSITE ROUTES ========== */}
        <Route
          path="/"
          element={
            <>
              <Header />
              <Home />
              <Footer />
            </>
          }
        />

        <Route
          path="/about"
          element={
            <>
              <Header />
              <About />
              <Footer />
            </>
          }
        />

        <Route
          path="/contact"
          element={
            <>
              <Header />
              <Contact />
              <Footer />
            </>
          }
        />

        <Route
          path="/know-more"
          element={
            <>
              <Header />
              <KnowMore />
              <Footer />
            </>
          }
        />

        <Route
          path="/privacy-policy"
          element={
            <>
              <Header />
              <PrivacyPolicy />
              <Footer />
            </>
          }
        />

        <Route
          path="/terms-conditions"
          element={
            <>
              <Header />
              <TermsConditions />
              <Footer />
            </>
          }
        />

        <Route
          path="/tender-coconut-water"
          element={
            <>
              <Header />
              <TenderCoconutWater />
              <Footer />
            </>
          }
        />

        {/* ========== ADMIN ROUTES ========== */}
        <Route path="/admin/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <Protected>
              <AdminLayout />
            </Protected>
          }
        >
          <Route index element={<Dashboard />} />

  {/* Dynamic CMS Page */}
  <Route path="cms/:key" element={<CmsEditor />} />

  {/* Individual Static CMS Pages */}
  <Route path="cms/hero" element={<CmsHero />} />
  <Route path="cms/slider" element={<CmsSlider />} />
  <Route path="cms/story" element={<CmsStory />} />
  <Route path="cms/product-section" element={<CmsProductSection />} /> 

  {/* Certification & Badges CMS */}
  <Route path="cms/certification" element={<AdminCertificationEditor />} />
  <Route path="/admin/cms/testimonials" element={<AdminTestimonialsEditor />} />
  <Route path="/admin/cms/benefits" element={<AdminBenefitsEditor />} />
  <Route path="/admin/cms/highlight" element={<AdminHighlightEditor />} />
  <Route path="/admin/cms/messages" element={<CmsContactMessages />} />
<Route path="/admin/cms/contact" element={<CmsContactInfo />} />
<Route path="/admin/cms/vision-values" element={<CmsVisionValuesEditor />} />
<Route path="/admin/cms/about-hero" element={<CmsStoryEditor />} />
<Route path="/admin/cms/products" element={<CmsProductEditor />} />




        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
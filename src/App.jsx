import "./App.css";
import { Routes, Route } from "react-router-dom";

/* Components */
import Navbar from "./components/Navbar";
import HS3Footer from "./components/HS3Footer";   

/* Pages */
import Home from "./components/Home";
import Services from "./components/Services";
import About from "./components/AboutHome";
import OurSer from "./components/OurSer";
import Stats from "./components/Stats";
import Termin from "./components/Termin";
import Group from "./components/Group";
import LatestNews from "./components/LatestNews";
import BookAppointment from "./components/BookAppointment";
import Clients from "./components/Clients";

/* Home Styles */
import HomeStyle1 from "./components/HomeStyle1";
import HomeSty1 from "./components/HomeSty1";



import HomeStyle2 from "./components/HomeStyle2";
import HomeStyleTeam from "./components/HomeStyleTeam";
import HSLatestNews from "./components/HSLatestNews";
import HomeStyleBA from "./components/HomeStyleBA";
import HSClients from "./components/HSClients";

import HomeStyle3 from "./components/HomeStyle3";
import HSOurService from "./components/HSOurService";
import HSStats from "./components/HSStats";
import HSPricing from "./components/HSPricing";
import HSTeam from "./components/HSTeam";
import HS3LatestNews from "./components/HS3LatestNews";
import HSBA from "./components/HSBA";
import HS3Clients from "./components/HS3Clients";

/* About */
import AboutSection from "./components/AboutSection";

/* Services */
import OurServices from "./components/OurServices";
import ServiceDetails from "./components/ServiceDetails";

/* Other Pages */
import PricingSection from "./components/PricingSection";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import NotFoundPage from "./components/NotFoundPage";

/* Blog */
import BlogPage from "./components/BlogPage";
import BlogGridPage from "./components/BlogGridPage";
import BlogSinglePage from "./components/BlogSinglePage";

/* Contact */
import Contact from "./components/Contact";

function App() {
  return (
    <div className="App">
      <Navbar />

      {/* All Pages */}
      <Routes>

        {/* MAIN HOME */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <Services />
              <About />
              <OurSer />
              <Stats />
              <Termin />
              <Group />
              <LatestNews />
              <BookAppointment />
              <Clients />
            </>
          }
        />
        {/* HOME STYLE 1 */}
        <Route
          path="/home-style-1"
          element={
            <>
              <HomeStyle1 />
              <HomeSty1 />
      
            </>
          }
          />

        {/* HOME STYLE 2 */}
        <Route
          path="/home-style-2"
          element={
            <>
              <HomeStyle2 />
              <HomeStyleTeam />
              <HSLatestNews />
              <HomeStyleBA />
              <HSClients />
            </>
          }
        />

        {/* HOME STYLE 3 */}
        <Route
          path="/home-style-3"
          element={
            <>
              <HomeStyle3 />
              <HSOurService />
              <HSStats />
              <HSPricing />
              <HSTeam />
              <HS3LatestNews />
              <HSBA />
              <HS3Clients />
            </>
          }
        />

        {/* ABOUT */}
        <Route path="/about" element={<AboutSection />} />

        {/* SERVICES */}
        <Route
          path="/services"
          element={
            <>
            
              <OurServices />
              
            </>
          }
        />


       
        <Route path="/service-single" element={<ServiceDetails />} />

        {/* OTHER PAGES */}
        <Route path="/pricing" element={<PricingSection />} />
        <Route path="/team" element={<Team />} />
        <Route path="/testimonials" element={<Testimonials />} />

        {/* BLOG */}
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog-grid" element={<BlogGridPage />} />
        <Route path="/blog-single" element={<BlogSinglePage />} />

        {/* CONTACT */}
        <Route path="/contact" element={<Contact />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>

      {/* GLOBAL FOOTER */}
      <HS3Footer />   {/* ✅ Correct footer component */}
    </div>
  );
}

export default App;

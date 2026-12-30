import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppBot from './components/WhatsAppBot';
import AnalyticsTracker from './components/AnalyticsTracker';
import ScrollToTop from './components/ScrollToTop';
import AmbientBackground from './components/AmbientBackground';

const Home = lazy(() => import('./pages/Home'));
const GenAI = lazy(() => import('./pages/GenAI'));
const SoftwareSolutions = lazy(() => import('./pages/SoftwareSolutions'));
const CaseStudies = lazy(() => import('./pages/resources/CaseStudies'));
const Blogs = lazy(() => import('./pages/resources/Blogs'));
const Ebooks = lazy(() => import('./pages/resources/Ebooks'));
const WhoWeAre = lazy(() => import('./pages/company/WhoWeAre'));
const ContactUs = lazy(() => import('./pages/company/ContactUs'));
const Article = lazy(() => import('./pages/Article'));
const Whitepaper = lazy(() => import('./pages/resources/Whitepaper'));
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/legal/TermsAndConditions'));
const DigitalMarketing = lazy(() => import('./pages/DigitalMarketing'));
const GenquantaaGTMOS = lazy(() => import('./pages/products/GenquantaaGTMOS'));
const CallingAgent = lazy(() => import('./pages/CallingAgent'));
const DataSolutions = lazy(() => import('./pages/DataSolutions'));
const AgenticAI = lazy(() => import('./pages/AgenticAI'));
const Careers = lazy(() => import('./pages/Careers'));
const MLHacksSession = lazy(() => import('./pages/MLHacksSession'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AnalyticsTracker />
      <div className="min-h-screen bg-[#F4F7EE] text-[#1A130E] font-inter selection:bg-[#003D2B]/15 relative overflow-x-hidden w-full">
        {/* ScrollProgress removed to eliminate the top orange indicator */}
        <AmbientBackground variant="light" />
        <Navbar />
        <main className="relative z-[1]">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-[#003D2B] border-t-transparent animate-spin" aria-label="Loading page" />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/calling-agent" element={<CallingAgent />} />
              <Route path="/callingagent" element={<Navigate to="/calling-agent" replace />} />
              <Route path="/ai-voice-assistant" element={<Navigate to="/calling-agent" replace />} />
              <Route path="/data-solutions" element={<DataSolutions />} />
              <Route path="/data-engineering" element={<Navigate to="/data-solutions" replace />} />
              <Route path="/cloud-data-engineering" element={<Navigate to="/data-solutions" replace />} />
              <Route path="/gen-ai" element={<GenAI />} />
              <Route path="/software-solutions" element={<SoftwareSolutions />} />
              <Route path="/digital-marketing" element={<DigitalMarketing />} />
              <Route path="/services/digital-marketing" element={<Navigate to="/digital-marketing" replace />} />
              <Route path="/agentic-ai" element={<AgenticAI />} />
              <Route path="/services/agentic-ai" element={<Navigate to="/agentic-ai" replace />} />
              <Route path="/resources/case-studies" element={<CaseStudies />} />
              <Route path="/resources/blogs" element={<Blogs />} />
              <Route path="/blogs" element={<Navigate to="/resources/blogs" replace />} />
              <Route path="/blog" element={<Navigate to="/resources/blogs" replace />} />
              <Route path="/resources/ebooks" element={<Ebooks />} />
              <Route path="/resources/whitepaper" element={<Whitepaper />} />
              <Route path="/company/who-we-are" element={<WhoWeAre />} />
              <Route path="/company/contact-us" element={<ContactUs />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/company/careers" element={<Navigate to="/careers" replace />} />
              <Route path="/ml-hacks" element={<MLHacksSession />} />
              <Route path="/ml-session" element={<Navigate to="/ml-hacks" replace />} />
              <Route path="/sessions/ml-hacks" element={<Navigate to="/ml-hacks" replace />} />
              <Route path="/company/technical-partners" element={<Navigate to="/company/who-we-are" replace />} />
              <Route path="/platform" element={<GenquantaaGTMOS />} />
              <Route path="/products/genquantaa-gtm-os" element={<Navigate to="/platform" replace />} />
              <Route path="/products/gtm-os" element={<Navigate to="/platform" replace />} />
              <Route path="/products" element={<Navigate to="/platform" replace />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
              <Route path="/:slug" element={<Article />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppBot />
      </div>
    </Router>
  );
}

export default App;

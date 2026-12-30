import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AmbientBackground from './components/AmbientBackground';
import { SSRSEOContext, type SSRSEOCollector } from './components/SEO';
import Home from './pages/Home';
import GenAI from './pages/GenAI';
import SoftwareSolutions from './pages/SoftwareSolutions';
import CaseStudies from './pages/resources/CaseStudies';
import Blogs from './pages/resources/Blogs';
import Ebooks from './pages/resources/Ebooks';
import WhoWeAre from './pages/company/WhoWeAre';
import ContactUs from './pages/company/ContactUs';
import Article, { articles, SSRArticleContext } from './pages/Article';
import Whitepaper from './pages/resources/Whitepaper';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import TermsAndConditions from './pages/legal/TermsAndConditions';
import DigitalMarketing from './pages/DigitalMarketing';
import GenquantaaGTMOS from './pages/products/GenquantaaGTMOS';
import CallingAgent from './pages/CallingAgent';
import DataSolutions from './pages/DataSolutions';
import AgenticAI from './pages/AgenticAI';
import Careers from './pages/Careers';
import MLHacksSession from './pages/MLHacksSession';

export const ARTICLE_FILES: Record<string, string> = Object.fromEntries(
  Object.entries(articles).map(([slug, meta]) => [slug, meta.file])
);

export const PRERENDER_ROUTES: string[] = [
  '/',
  '/agentic-ai',
  '/calling-agent',
  '/platform',
  '/software-solutions',
  '/data-solutions',
  '/gen-ai',
  '/digital-marketing',
  '/company/who-we-are',
  '/company/contact-us',
  '/careers',
  '/ml-hacks',
  '/resources/case-studies',
  '/resources/blogs',
  '/resources/ebooks',
  '/resources/whitepaper',
  '/privacy-policy',
  '/terms-and-conditions',
  ...Object.keys(articles).map((slug) => `/${slug}`),
];

export function renderRoute(
  urlPath: string,
  preloadedArticles: Record<string, string>
) {
  const seoCollector: SSRSEOCollector = {};

  const html = renderToString(
    <SSRSEOContext.Provider value={seoCollector}>
      <SSRArticleContext.Provider value={preloadedArticles}>
        <StaticRouter location={urlPath}>
          <div className="min-h-screen bg-[#F4F7EE] text-[#1A130E] font-inter selection:bg-[#003D2B]/15 relative overflow-x-hidden w-full">
            <AmbientBackground variant="light" />
            <Navbar />
            <main className="relative z-[1]">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/calling-agent" element={<CallingAgent />} />
                <Route path="/data-solutions" element={<DataSolutions />} />
                <Route path="/gen-ai" element={<GenAI />} />
                <Route path="/software-solutions" element={<SoftwareSolutions />} />
                <Route path="/digital-marketing" element={<DigitalMarketing />} />
                <Route path="/agentic-ai" element={<AgenticAI />} />
                <Route path="/resources/case-studies" element={<CaseStudies />} />
                <Route path="/resources/blogs" element={<Blogs />} />
                <Route path="/resources/ebooks" element={<Ebooks />} />
                <Route path="/resources/whitepaper" element={<Whitepaper />} />
                <Route path="/company/who-we-are" element={<WhoWeAre />} />
                <Route path="/company/contact-us" element={<ContactUs />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/ml-hacks" element={<MLHacksSession />} />
                <Route path="/platform" element={<GenquantaaGTMOS />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                <Route path="/:slug" element={<Article />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </StaticRouter>
      </SSRArticleContext.Provider>
    </SSRSEOContext.Provider>
  );

  return {
    html,
    seo: seoCollector.data,
  };
}

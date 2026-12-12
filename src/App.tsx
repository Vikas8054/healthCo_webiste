import { Routes, Route } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop/ScrollToTop';
import { RouteMeta } from './components/RouteMeta/RouteMeta';
import { ScrollReveal } from './components/ScrollReveal/ScrollReveal';
import { ScrollProgress } from './components/ScrollProgress/ScrollProgress';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { Home } from './pages/Home/Home';
import { Platform } from './pages/Platform/Platform';
import { Roadmap } from './pages/Roadmap/Roadmap';
import { Contact } from './pages/Contact/Contact';
import { ReferralIntake } from './pages/ReferralIntake/ReferralIntake';
import { SchedulingAI } from './pages/SchedulingAI/SchedulingAI';
import { VoiceAI } from './pages/VoiceAI/VoiceAI';
import { PatientComms } from './pages/PatientComms/PatientComms';
import { SelfServePlatform } from './pages/SelfServePlatform/SelfServePlatform';
import { ManagedIntake } from './pages/ManagedIntake/ManagedIntake';
import { ReferralCoNetworks } from './pages/ReferralCoNetworks/ReferralCoNetworks';
import { ClinicKiosks } from './pages/ClinicKiosks/ClinicKiosks';
import { SpecialtyWorkflowPacks } from './pages/SpecialtyWorkflowPacks/SpecialtyWorkflowPacks';
import { IntegrationsHub } from './pages/IntegrationsHub/IntegrationsHub';
import { Blog } from './pages/Blog/Blog';
import { CustomerStories } from './pages/CustomerStories/CustomerStories';
import { ROICalculatorPage } from './pages/ROICalculatorPage/ROICalculatorPage';
import { SecurityTrust } from './pages/SecurityTrust/SecurityTrust';
import { SignUpConfirm } from './pages/SignUpConfirm/SignUpConfirm';
import { SignUpProvider } from './components/SignUp/SignUpProvider';
import './App.css';
import './styles/premium.css';

function App() {
  return (
    <SignUpProvider>
      <ScrollToTop />
      <RouteMeta />
      <ScrollReveal />
      <ScrollProgress />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/platform/referral-intake" element={<ReferralIntake />} />
          <Route path="/platform/scheduling-ai" element={<SchedulingAI />} />
          <Route path="/platform/voice-ai" element={<VoiceAI />} />
          <Route path="/platform/patient-comms" element={<PatientComms />} />
          <Route path="/solutions/self-serve-platform" element={<SelfServePlatform />} />
          <Route path="/solutions/managed-intake" element={<ManagedIntake />} />
          <Route path="/roadmap/referralco" element={<ReferralCoNetworks />} />
          <Route path="/roadmap/kiosks" element={<ClinicKiosks />} />
          <Route path="/roadmap/specialties" element={<SpecialtyWorkflowPacks />} />
          <Route path="/roadmap/integrations" element={<IntegrationsHub />} />
          <Route path="/resources/blog" element={<Blog />} />
          <Route path="/resources/customers" element={<CustomerStories />} />
          <Route path="/resources/roi-calculator" element={<ROICalculatorPage />} />
          <Route path="/resources/security" element={<SecurityTrust />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<SignUpConfirm />} />
        </Routes>
      </main>
      <Footer />
    </SignUpProvider>
  );
}

export default App;

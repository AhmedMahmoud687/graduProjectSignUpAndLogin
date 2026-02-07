import { BrowserRouter, Routes, Route } from "react-router";
import { AppProvider } from "./context/AppContext";
import { ToastProvider } from "./components/ui/toast";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { OfflineIndicator } from "./components/OfflineIndicator";
import { WhatsAppChatBot } from "./components/WhatsAppChatBot";
import { ScrollToTop } from "./components/ScrollToTop";
import { LandingPage } from "./pages/LandingPage";
import { ServicePage } from "./pages/ServicePage";
import { ServicesOverview } from "./pages/ServicesOverview";
import { SetReminderPage } from "./pages/SetReminderPage";
import { ProviderRegisterPage } from "./pages/ProviderRegisterPage";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ProviderDashboard } from "./pages/ProviderDashboard";
import { MessagesPage } from "./pages/MessagesPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { DeviceSimulationPage } from "./pages/DeviceSimulationPage";
import { DeviceControlPage } from "./pages/DeviceControlPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ProviderProfilePage } from "./pages/ProviderProfilePage";
import { Toaster } from "sonner@2.0.3";

export default function App() {
  return (
    <ToastProvider>
      <AppProvider>
        <Toaster position="top-center" richColors />
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col">
            <OfflineIndicator />
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route
                  path="/services"
                  element={<ServicesOverview />}
                />
                <Route
                  path="/service/:serviceType"
                  element={<ServicePage />}
                />
                <Route
                  path="/set-reminder"
                  element={<SetReminderPage />}
                />
                <Route
                  path="/provider-register"
                  element={<ProviderRegisterPage />}
                />
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/dashboard"
                  element={<DashboardPage />}
                />
                <Route
                  path="/provider-dashboard"
                  element={<ProviderDashboard />}
                />
                <Route
                  path="/messages"
                  element={<MessagesPage />}
                />
                <Route path="/about" element={<AboutPage />} />
                <Route
                  path="/contact"
                  element={<ContactPage />}
                />
                <Route
                  path="/device-simulation/:id"
                  element={<DeviceSimulationPage />}
                />
                <Route
                  path="/device-control/:id"
                  element={<DeviceControlPage />}
                />
                <Route
                  path="/profile"
                  element={<ProfilePage />}
                />
                <Route
                  path="/provider-profile/:id"
                  element={<ProviderProfilePage />}
                />
              </Routes>
            </main>
            <Footer />
            <WhatsAppChatBot />
          </div>
        </BrowserRouter>
      </AppProvider>
    </ToastProvider>
  );
}
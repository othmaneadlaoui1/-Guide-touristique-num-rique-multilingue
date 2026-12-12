import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ItineraryProvider } from "./context/ItineraryContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";

// Import des composants principaux
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

// Import des pages
import Home from "./pages/Home";
import Cities from "./pages/Cities";
import CityDetail from "./pages/CityDetail";
import Guides from "./pages/Guides";
import Tours from "./pages/Tours";
import TourDetail from "./pages/TourDetail";
import BookingForm from "./pages/BookingForm";
import Itinerary from "./pages/Itinerary";
import MapPage from "./pages/MapPage";
import NotFound from "./pages/NotFound";
import GenerateurGuide from "./pages/GenerateurGuide";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";

import Protected from "./components/Protected";
import Dashboard from "./pages/Dashboard";

// Créer une instance du QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <ItineraryProvider>
        <AuthProvider>
          <BrowserRouter>
            <NavBar />
            <main className="min-h-screen">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/cities" element={<Cities />} />
                <Route path="/city/:id" element={<CityDetail />} />
                <Route path="/guides" element={<Guides />} />
                <Route path="/tours" element={<Tours />} />
                <Route path="/tours/:id" element={<TourDetail />} />
                <Route path="/tours/:id/booking" element={<Protected><BookingForm /></Protected>} />
                <Route path="/booking" element={<Protected><BookingForm /></Protected>} />
                <Route path="/itinerary" element={<Itinerary />} />
                <Route path="/map" element={<MapPage />} />
                <Route path="/generateur" element={<GenerateurGuide />} />
                <Route path="/mes-reservations" element={<Protected><Dashboard /></Protected>} />
                <Route path="/admin" element={<Protected admin><Dashboard admin /></Protected>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <Toaster />
            <Sonner />
          </BrowserRouter>
        </AuthProvider>
      </ItineraryProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

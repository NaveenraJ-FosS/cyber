import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SignupPage from "./pages/SignupPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import VirtualLabPage from "./pages/VirtualLabPage";
import OfflineCoursesPage from "./pages/OfflineCoursesPage";
import PricingPage from "./pages/PricingPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";
import MyCoursesPage from "./pages/MyCoursesPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={SignupPage} />
          <Route path="/home" component={HomePage} />
          <Route path="/login" component={LoginPage} />
          <Route path="/course/:courseId" component={CourseDetailPage} />
          <Route path="/virtual-lab" component={VirtualLabPage} />
          <Route path="/offline-courses" component={OfflineCoursesPage} />
          <Route path="/pricing" component={PricingPage} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/faq" component={FAQPage} />
          <Route path="/my-courses" component={MyCoursesPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import SignupPage from "./pages/SignupPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import CourseLearningPage from "./pages/CourseLearningPage";
import VirtualLabPage from "./pages/VirtualLabPage";
import OfflineCoursesPage from "./pages/OfflineCoursesPage";
import OnlineCoursesPage from "./pages/OnlineCoursesPage";
import PricingPage from "./pages/PricingPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";
import MyCoursesPage from "./pages/MyCoursesPage";
import ProfilePage from "./pages/ProfilePage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import TransactionPage from "./pages/TransactionPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Switch>
        <Route path="/">
          <>
            <Header />
            <HomePage />
            <Footer />
          </>
        </Route>
        <Route path="/signup" component={SignupPage} />
        <Route path="/login" component={LoginPage} />
        <Route path="/forgot-password" component={ForgotPasswordPage} />
        <Route path="/reset-password" component={ResetPasswordPage} />
        <Route path="/home">
          <>
            <Header />
            <HomePage />
            <Footer />
          </>
        </Route>
        <Route path="/online-courses">
          <>
            <Header />
            <OnlineCoursesPage />
            <Footer />
          </>
        </Route>
        <Route path="/course/:courseId">
          {(params) => (
            <>
              <Header />
              <CourseDetailPage />
              <Footer />
            </>
          )}
        </Route>
        <Route path="/learn/:courseId">
          {(params) => (
            <>
              <CourseLearningPage />
            </>
          )}
        </Route>
        <Route path="/virtual-lab">
          <>
            <Header />
            <VirtualLabPage />
            <Footer />
          </>
        </Route>
        <Route path="/offline-courses">
          <>
            <Header />
            <OfflineCoursesPage />
            <Footer />
          </>
        </Route>
        <Route path="/pricing">
          <>
            <Header />
            <PricingPage />
            <Footer />
          </>
        </Route>
        <Route path="/contact">
          <>
            <Header />
            <ContactPage />
            <Footer />
          </>
        </Route>
        <Route path="/faq">
          <>
            <Header />
            <FAQPage />
            <Footer />
          </>
        </Route>
        <Route path="/privacy-policy">
          <>
            <Header />
            <PrivacyPolicyPage />
            <Footer />
          </>
        </Route>
        <Route path="/my-courses">
          <>
            <Header />
            <MyCoursesPage />
            <Footer />
          </>
        </Route>
        <Route path="/profile">
          <ProtectedRoute>
            <Header />
            <ProfilePage />
            <Footer />
          </ProtectedRoute>
        </Route>
        <Route path="/change-password">
          <ProtectedRoute>
            <Header />
            <ChangePasswordPage />
            <Footer />
          </ProtectedRoute>
        </Route>
        <Route path="/transaction">
          <ProtectedRoute>
            <Header />
            <TransactionPage />
            <Footer />
          </ProtectedRoute>
        </Route>
        <Route component={NotFound} />
      </Switch>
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

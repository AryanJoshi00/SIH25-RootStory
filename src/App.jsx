import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import HomePage from "./pages/HomePage";
import RecallPage from "./pages/RecallPage";
import AboutPage from "./pages/AboutPage";
import DownloadAppPage from "./pages/DownloadAppPage";
import NotFoundPage from "./pages/NotFoundPage";
import Layout from "./components/Layout";
import Loader from "./components/Loader";

// These pull in the QR reader and the map, so load them only when needed
const ScanPage = lazy(() => import("./pages/ScanPage"));
const ProductPage = lazy(() => import("./pages/ProductPage"));

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
      retry: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-earth-50">
          <Loader />
          <Layout>
            <Suspense fallback={<div className="min-h-screen bg-earth-50" />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/scan" element={<ScanPage />} />
                <Route path="/product/:code" element={<ProductPage />} />
                <Route path="/recall/:batchCode" element={<RecallPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/download" element={<DownloadAppPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
          <Toaster
            position="top-right"
            containerStyle={{ top: 80 }}
            toastOptions={{
              duration: 4000,
              style: {
                background: "#363636",
                color: "#fff",
              },
            }}
          />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;

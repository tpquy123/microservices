import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Lookup from "./pages/Lookup";
import WarrantyDetail from "./pages/WarrantyDetail";
import WarrantyRequest from "./pages/WarrantyRequest";
import TrackRequest from "./pages/TrackRequest";
import WarrantyHistory from "./pages/WarrantyHistory";

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-6xl mb-6">🍎</p>
      <h1 className="text-3xl font-bold text-white mb-3">
        404 – Trang không tồn tại
      </h1>
      <p className="text-apple-gray mb-8">
        Trang bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
      </p>
      <a href="/" className="btn-primary">
        Về trang chủ
      </a>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lookup" element={<Lookup />} />
          <Route path="/warranty/:id" element={<WarrantyDetail />} />
          <Route path="/request" element={<WarrantyRequest />} />
          <Route path="/track" element={<TrackRequest />} />
          <Route path="/history" element={<WarrantyHistory />} />
          <Route path="/history/:imei" element={<WarrantyHistory />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar, Home, Login, Register, KickedScreen, PendingScreen, RejectedScreen } from "./components/MainComponents";
import { SuperAdminDashboard } from "./components/SuperAdminDashboard";
import { AdminRTDashboard } from "./components/AdminRTDashboard";
import { WargaDashboard } from "./components/WargaDashboard";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/status/pending" element={<PendingScreen />} />
        <Route path="/status/rejected" element={<RejectedScreen />} />
        <Route path="/status/kicked" element={<KickedScreen />} />
        <Route path="/superadmin" element={<SuperAdminDashboard />} />
        <Route path="/admin" element={<AdminRTDashboard />} />
        <Route path="/dashboard/*" element={<WargaDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

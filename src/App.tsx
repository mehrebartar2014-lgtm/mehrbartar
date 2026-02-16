import React from "react";
import { HomePage } from "@/pages/HomePage";
import { Toaster } from "@/components/ui/sonner";
/**
 * Since main.tsx uses createBrowserRouter, App.tsx serves as a root 
 * structural component if needed, or simply exports the main entry logic.
 * In this setup, HomePage is the direct path for "/".
 */
function App() {
  return (
    <>
      <HomePage />
      <Toaster richColors position="top-center" dir="rtl" />
    </>
  );
}
export default App;
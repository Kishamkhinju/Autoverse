// File: app/services/page.tsx
import Footer from "@/src/components/Footer";
import Navbar from "@/src/components/navbar";
import ServicesPageComponent from "@/src/components/servicepage"; 

export default function Page() {
  return (
    <>
      <Navbar />

      <div className="pt-20 min-h-screen bg-gray-50">
        <ServicesPageComponent />
      </div>
      <Footer />
    </>
  );
}
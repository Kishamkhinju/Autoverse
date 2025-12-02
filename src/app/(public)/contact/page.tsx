// File: app/contact/page.tsx
import ContactPageComponent from "@/src/components/contactpage";
import Footer from "@/src/components/Footer";
import Navbar from "@/src/components/navbar";


export default function Page() {
  return (
    <>
      <Navbar />
      
      <div className="pt-20 min-h-screen bg-gray-50">
        <ContactPageComponent />
      </div>
      <Footer />
    </>
  );
}
import AboutPageComponent from "@/src/components/aboutpage";
import Navbar from "@/src/components/navbar";
import Footer from "@/src/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />

      <div className="pt-20 min-h-screen bg-gray-50">
        <AboutPageComponent />
      </div>
      <Footer />
    </>
  );
}
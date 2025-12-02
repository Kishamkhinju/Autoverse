import Link from "next/link";
import Navbar from "./navbar";
import Footer from "./Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="text-center space-y-6">

          <h1 className="text-4xl font-bold text-blue-500">
            Welcome To
          </h1>

          <p className="text-blue-500 text-lg">
            Autoverse Website
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-3 rounded-lg bg-blue-400 border border-gray-200 text-gray-200 flex items-center gap-2 justify-center"
            >
              Get Started <span>➜</span>
            </Link>

            <Link
              href="/login"
              className="px-8 py-3 rounded-lg bg-blue-400 border border-gray-200 text-gray-200"
            >
              Log In
            </Link>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}

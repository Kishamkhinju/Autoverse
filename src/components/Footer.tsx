import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Autoverse</h3>
                        <p className="text-gray-400">
                            Your trusted partner in automotive solutions.
                        </p>                   
                    </div>
                    <div className="mt-4">
                        <h3 className="text-white font-semibold mb-2">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                            <li><Link href="/terms">Terms of Service</Link></li>
                            <li><Link href="/contact">Contact Us</Link></li>
                        </ul>
                    </div>


                    <div className="mt-4">
                        <h3 className="text-white font-semibold mb-2">Follow us</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400">Twitter</a>
                            <a href="#" className="text-gray-400">Facebook</a>
                            <a href="#" className="text-gray-400">Instagram</a>
                            <a href="#" className="text-gray-400">Youtube</a>
                        </div>
                    </div>
                    <div className="mt-10 pt-2 text-center text-sm">
                        <p>Thank you for your visit.</p>
                    </div>

            </div>
        </footer>
    );
}
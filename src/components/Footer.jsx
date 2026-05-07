import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Footer() {
    return (
        <footer className="bg-[#704521] text-white mt-10">
            <div className="max-w-6xl mx-auto px-4 py-6 grid gap-6 sm:grid-cols-1 md:grid-cols-3">

                <div className="flex items-center gap-2">
                    <img src={logo} alt="logo" className="h-10" />
                    <h1 className="font-bold text-lg">Mega Shoppee</h1>
                </div>

                <div>
                    <h2 className="text-lg font-semibold mb-2">Quick Links</h2>
                    <ul className="space-y-1 text-gray-400">
                        <li><Link to="/" className="hover:text-white">Home</Link></li>
                        <li><Link to="/products" className="hover:text-white">Products</Link></li>
                        <li><Link to="/about" className="hover:text-white">About</Link></li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-lg font-semibold mb-2">Contact</h2>
                    <p className="text-sm text-gray-300">Email: customercare@megashoppee.com</p>
                    <p className="text-sm text-gray-300">Phone: +91 9876543210</p>
                </div>

            </div>

           

            <div className="text-center text-gray-300 text-sm border-t border-gray-700 py-3">
               This project is created using React web technology and designed using Tailwind CSS. © 2026 Mega Shoppee. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;
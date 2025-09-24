import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black text-gray-200 py-10 px-5 mt-20 ">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-around gap-8">
        <div className="flex-1 min-w-[180px]">
          <h4 className="text-lg font-semibold mb-3">About Us</h4>
          <p className="text-gray-400">
            Your one-stop shop for all your needs. Quality products, great prices.
          </p>
        </div>

        <div className="flex-1 min-w-[180px]">
          <h4 className="text-lg font-semibold mb-3">Customer Service</h4>
          <ul className="space-y-2">
            <li>
              <Link className="hover:text-white transition-colors" href="/wishlis">
                Shipping Info
              </Link>
            </li>
            <li>
              <Link className="hover:text-white transition-colors" href="/wishlis">
              Returns & Exchanges
              </Link>
            </li>
            <li>
              <Link className="hover:text-white transition-colors" href="/wishlis">
               Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex-1 min-w-[180px]">
          <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
          <div className="flex space-x-6 text-gray-400">
           <Link className="hover:text-white transition-colors" href="/wishlis">
                 <FaFacebookF size={24} />
              </Link> 
              <Link className="hover:text-white transition-colors" href="/wishlis">
                 <FaTwitter size={24} />
              </Link> 
              <Link className="hover:text-white transition-colors" href="/wishlist">
                 <FaInstagram size={24} />
              </Link>
             
         
             
          
             
        
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} TrendWave. All rights reserved.
      </div>
    </footer>
  );
}
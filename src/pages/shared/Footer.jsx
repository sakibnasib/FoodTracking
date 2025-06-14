import { Link } from 'react-router';
import { FaFacebookF, FaGithub, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 px-5 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo and Description */}
        <div>
          <h2 className="text-2xl font-bold mb-2 text-green-400">🥗SafeBite</h2>
          <p className="text-sm text-gray-300">
            Your personal food expiry tracker. Save food, save money, and reduce waste — all in one place.
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-green-300">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-green-400">Home</Link></li>
            <li><Link to="/fridge" className="hover:text-green-400">Fridge</Link></li>
            <li><Link to="/addfood" className="hover:text-green-400">Add Food</Link></li>
            <li><Link to="/myitams" className="hover:text-green-400">My Items</Link></li>
          </ul>
        </div>

        {/* Social Media & Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-green-300">Connect</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-green-400">
              <FaFacebookF size={20} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-green-400">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-green-400">
              <FaLinkedinIn size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} SafeBite. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

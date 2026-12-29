import { Link } from 'react-router-dom';
import ysseLogo from '../assets/icons/ysse-logo.jpg';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Shared portal footer with navigation links, official social channels, and organization info.
 */
function Footer() {
  return (
    <footer className="bg-ysse-forest text-[#d1e7db] pt-14">
      <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-[1.4fr_0.8fr_0.8fr] gap-9 pb-10">
        <div>
          <Link to="/" className="inline-flex items-center mb-3.5">
            <span className="inline-flex items-center justify-center bg-white p-1.5 rounded-xl">
              <img
                src={ysseLogo}
                alt="YSSE — Stage of Innovation"
                className="w-15 h-15 object-cover rounded-lg"
              />
            </span>
          </Link>
          <p className="text-[0.94rem] leading-relaxed max-w-[44ch] mb-3">
            Youth School for Social Entrepreneurs (YSSE) is a youth-led global
            platform founded in 2015, empowering young changemakers to tackle
            poverty and unemployment through social entrepreneurship.
          </p>
          <p className="text-[0.84rem] text-[#94bca6]">
            House 6, Road 3, Senpara Parbata, Mirpur 10, Dhaka 1216, Bangladesh
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-white mb-3.5">Explore</h3>
          <ul className="flex flex-col gap-2 text-[0.94rem]">
            <li>
              <Link to="/" className="hover:text-ysse-parrot hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-ysse-parrot hover:underline">
                About YSSE
              </Link>
            </li>
            <li>
              <Link to="/notices" className="hover:text-ysse-parrot hover:underline">
                Notices
              </Link>
            </li>
            <li>
              <Link to="/events" className="hover:text-ysse-parrot hover:underline">
                Events
              </Link>
            </li>
            <li>
              <Link to="/programs" className="hover:text-ysse-parrot hover:underline">
                Programs
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-ysse-parrot hover:underline">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-base font-bold text-white mb-3.5">
            Connect With YSSE
          </h3>
          <ul className="flex flex-col gap-2 text-[0.94rem]">
            <li>
              <a
                href="https://www.facebook.com/YSSEGlobal"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ysse-parrot hover:underline"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/company/ysseglobal/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ysse-parrot hover:underline"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://youtube.com/@ysseglobal"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ysse-parrot hover:underline"
              >
                YouTube
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/ysseglobal"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ysse-parrot hover:underline"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://ysseglobal.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ysse-parrot hover:underline"
              >
                ysseglobal.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#94bca6]/20 py-4.5 text-[0.86rem] text-[#94bca6]">
        <div className="max-w-6xl mx-auto px-5 flex flex-wrap items-center justify-between gap-3">
          <p>
            &copy; {CURRENT_YEAR} Youth School for Social Entrepreneurs (YSSE).
            All rights reserved.
          </p>
          <p className="font-medium text-[#d1e7db]">Stage of Innovation</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

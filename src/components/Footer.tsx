import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>

            <h3 className="text-3xl font-black">
              <span className="text-blue-500">Trans</span>
              <span className="text-orange-500">Go</span>
            </h3>

            <p className="text-slate-400 mt-6">
              Reliable transportation, warehousing and logistics
              solutions helping businesses move goods across India.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h4 className="font-bold text-lg mb-6">
              Quick Links
            </h4>

            <ul className="space-y-3 text-slate-400">

              <li>
                <a href="#about">About Us</a>
              </li>

              <li>
                <a href="#services">Services</a>
              </li>

              <li>
                <a href="#fleet">Fleet</a>
              </li>

              <li>
                <a href="#contact">Contact</a>
              </li>

            </ul>

          </div>

          {/* Services */}
          <div>

            <h4 className="font-bold text-lg mb-6">
              Services
            </h4>

            <ul className="space-y-3 text-slate-400">

              <li>Full Truck Load</li>
              <li>Part Load Transport</li>
              <li>Warehousing</li>
              <li>Express Delivery</li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h4 className="font-bold text-lg mb-6">
              Contact Info
            </h4>

            <div className="space-y-4 text-slate-400">

              <div className="flex gap-3">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex gap-3">
                <Mail size={18} />
                <span>info@transgo.com</span>
              </div>

              <div className="flex gap-3">
                <MapPin size={18} />
                <span>Mumbai, Maharashtra, India</span>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Bar */}

      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-500 text-sm">
            © 2026 TransGo Logistics. All Rights Reserved.
          </p>

          <p className="text-slate-500 text-sm">
            Crafted with ❤️ by
            <span className="text-blue-400 font-semibold ml-2">
              DnyanuX
              Web Design • Development
              • Digital Solutions
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
}
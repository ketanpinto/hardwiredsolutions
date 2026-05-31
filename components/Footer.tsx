import Link from "next/link"

const footerLinks = {
  services: [
    { label: "Solar Solutions", href: "/services#solar" },
    { label: "Home Automation", href: "/services#automation" },
    { label: "WiFi Networks", href: "/services#wifi" },
    { label: "CCTV Security", href: "/services#security" },
    { label: "Generator Systems", href: "/services#generators" },
  ],
  company: [
    { label: "About Us", href: "/#about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  support: [
    { label: "Help Center", href: "/contact" },
    { label: "Warranty", href: "/contact" },
    { label: "24/7 Support", href: "/contact" },
  ],
}

export default function Footer() {
  return (
    <footer className="relative bg-obsidian border-t border-white/[0.04]">
      {/* Gradient top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <img
                src="/hardwired.jpg"
                alt="Hardwired Solutions"
                className="h-8 w-8 rounded-lg ring-1 ring-white/10 grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <span className="text-lg font-clash font-semibold text-white tracking-tight">
                Hardwired<span className="text-cyan">.</span>
              </span>
            </Link>
            <p className="text-sm text-silver leading-relaxed max-w-xs">
              Your trusted partner for smart technology, solar energy, and security solutions in Goa.
            </p>
            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {["Instagram", "Facebook", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="w-9 h-9 rounded-full border border-white/[0.06] flex items-center justify-center text-silver hover:text-cyan hover:border-cyan/30 transition-all duration-300 text-xs font-medium"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-[0.2em] mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-silver hover:text-cyan transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-[0.2em] mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-silver hover:text-cyan transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-[0.2em] mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-silver">
              <li>+91 7620856522</li>
              <li className="break-all">Hardwiredsolutions99@gmail.com</li>
              <li>H.No.413, Salem, Salvador Do Mundo, North Goa 403101</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.04] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-silver/60">
          <p>© {new Date().getFullYear()} Hardwired Solutions. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="opacity-60 uppercase tracking-[0.15em]">Design & Dev by</span>
            <a
              href="https://noryxstudios.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-cyan transition-colors duration-300 relative group"
            >
              Noryx Studios
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-cyan group-hover:w-full transition-all duration-500" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

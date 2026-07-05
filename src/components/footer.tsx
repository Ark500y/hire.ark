import Link from "next/link";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="bg-[#020202] pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="lg:col-span-2">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Let's Build Something <br />
              <span className="text-primary italic">Extraordinary.</span>
            </h2>
            <p className="text-foreground/60 max-w-md mb-8">
              Premium web design and AI-integrated development tailored for brands that want to stand out globally.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://wa.me/923141495630"
                target="_blank"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors cursor-hover font-medium"
              >
                WhatsApp Me <FiArrowUpRight size={18} />
              </Link>
              <Link
                href="mailto:ark303777@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors cursor-hover font-medium"
              >
                Email Me <FiArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Navigation</h3>
            <ul className="space-y-4 text-foreground/60">
              <li><Link href="/" className="hover:text-primary transition-colors cursor-hover">Home</Link></li>
              <li><Link href="#about" className="hover:text-primary transition-colors cursor-hover">About</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors cursor-hover">Services</Link></li>
              <li><Link href="#portfolio" className="hover:text-primary transition-colors cursor-hover">Portfolio</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Socials</h3>
            <ul className="space-y-4 text-foreground/60">
              <li><Link href="#" className="hover:text-primary transition-colors cursor-hover inline-flex items-center gap-2"><FiLinkedin size={18} /> LinkedIn</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors cursor-hover inline-flex items-center gap-2"><FiTwitter size={18} /> Twitter</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors cursor-hover inline-flex items-center gap-2"><FiGithub size={18} /> GitHub</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-sm text-foreground/40">
          <p>© {new Date().getFullYear()} ARK. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-foreground transition-colors cursor-hover">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors cursor-hover">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Abstract Background Element */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/4 translate-x-1/4 pointer-events-none" />
    </footer>
  );
}

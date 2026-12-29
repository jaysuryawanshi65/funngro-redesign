import { Link } from 'react-router-dom'
import { Globe, Mail, ArrowUpRight } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-[#10251c] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-12 pb-12">

          <div>
            <h2 className="text-3xl font-black text-green-400 mb-4">
              funngro.
            </h2>

            <p className="text-gray-400 leading-7 max-w-sm">
              Connecting companies with talented teenagers to create
              meaningful opportunities and build future-ready skills.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-5">Explore</h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <Link to="/" className="hover:text-green-400">Companies</Link>
              <Link to="/teen" className="hover:text-green-400">Teens</Link>
              <a href="#how-it-works" className="hover:text-green-400">
                How it works
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-5">Let's Connect</h3>

            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/funngro/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-green-500 flex items-center justify-center transition"
              >
                <Globe size={20} />
              </a>

              <a
                href="https://www.linkedin.com/company/funngro/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-green-500 flex items-center justify-center transition"
              >
                <ArrowUpRight size={20} />
              </a>

              <a
                href="mailto:info@funngro.com"
                aria-label="Email"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-green-500 flex items-center justify-center transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-400">
          <p>© 2026 Funngro. All rights reserved.</p>
          <p>Building opportunities. Empowering futures.</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
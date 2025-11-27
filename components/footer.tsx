import Link from "next/link"
import { Facebook, Twitter, Linkedin, Github } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Logo on the left */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-purple-500">
              <span className="text-xl font-bold text-white">P</span>
            </div>
            <span className="text-xl font-bold text-white">Productive</span>
          </div>

          {/* Links in the center */}
          <nav className="flex gap-8">
            <Link href="#product" className="text-gray-400 transition-colors hover:text-white">
              Product
            </Link>
            <Link href="#company" className="text-gray-400 transition-colors hover:text-white">
              Company
            </Link>
            <Link href="#resources" className="text-gray-400 transition-colors hover:text-white">
              Resources
            </Link>
          </nav>

          {/* Social media icons on the right */}
          <div className="flex gap-4">
            <Link href="#" className="text-gray-400 transition-colors hover:text-purple-500" aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-gray-400 transition-colors hover:text-purple-500" aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-gray-400 transition-colors hover:text-purple-500" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-gray-400 transition-colors hover:text-purple-500" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-zinc-800 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Productive. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

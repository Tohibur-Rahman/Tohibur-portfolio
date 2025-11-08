"use client"

import { Mail, Phone, MapPin, X, Menu } from "lucide-react"
import { useState } from "react"

interface SidebarProps {
  activeSection: string
  onSectionClick: (section: string) => void
}

export default function Sidebar({ activeSection, onSectionClick }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const sections = [
    { id: "about", label: "About", icon: "◆" },
    { id: "education", label: "Education", icon: "◆" },
    { id: "experience", label: "Experience", icon: "◆" },
    { id: "interests", label: "Interests", icon: "◆" },
    { id: "publications", label: "Publications", icon: "◆" },
    { id: "skills", label: "Skills", icon: "◆" },
    { id: "leadership", label: "Leadership", icon: "◆" },
    { id: "certificates", label: "Certificates", icon: "◆" },
    { id: "contact", label: "Contact", icon: "◆" },
  ]

  const handleSectionClick = (sectionId: string) => {
    onSectionClick(sectionId)
    setIsOpen(false)
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-md bg-[#D97D55] text-white hover:bg-[#c2664a] transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <aside
        className={`fixed left-0 top-0 h-screen w-full md:w-72 bg-[#D97D55] border-r border-[#c2664a] overflow-y-auto p-8 transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="mb-8 flex flex-col items-center">
          <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-white/30 mb-4 flex-shrink-0">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20251109_013703-I1YhldBgbUmuztrQfP8JxBUAKHYfXf.jpg"
              alt="Md. Tohibur Mandol"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-3 mb-8 text-sm">
          <div className="flex items-start gap-2 text-white/90">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-white" />
            <span>Mirpur-2, Dhaka, Bangladesh</span>
          </div>
          <div className="flex items-start gap-2 text-white/90">
            <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-white" />
            <a href="mailto:tohiburmandol09@gmail.com" className="hover:text-white/70 transition-colors break-all">
              tohiburmandol09@gmail.com
            </a>
          </div>
          <div className="flex items-start gap-2 text-white/90">
            <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-white" />
            <a href="tel:+880-1890724615" className="hover:text-white/70 transition-colors">
              +880-1890724615
            </a>
          </div>
        </div>

        <nav className="space-y-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => handleSectionClick(section.id)}
              className={`w-full text-left px-4 py-2.5 rounded-md transition-all duration-200 text-sm font-medium ${
                activeSection === section.id ? "bg-[#c2664a] text-white" : "text-white hover:bg-[#c2664a]/50"
              }`}
            >
              <span className="mr-2">{section.icon}</span>
              {section.label}
            </button>
          ))}
        </nav>

        <div className="mt-8 pt-8 border-t border-white/20">
          <p className="text-xs text-white/60">© 2025 Md. Tohibur Mandol</p>
        </div>
      </aside>

      {isOpen && <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsOpen(false)} />}
    </>
  )
}

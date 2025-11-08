"use client"

import { useEffect, useState, useRef } from "react"
import Sidebar from "@/components/sidebar"
import Hero from "@/components/sections/hero"
import About from "@/components/sections/about"
import Education from "@/components/sections/education"
import Experience from "@/components/sections/experience"
import Interests from "@/components/sections/interests"
import Publications from "@/components/sections/publications"
import Skills from "@/components/sections/skills"
import Leadership from "@/components/sections/leadership"
import Certificates from "@/components/sections/certificates"
import Contact from "@/components/sections/contact"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")
  const [isScrolling, setIsScrolling] = useState(false)
  const sectionsRef = useRef<Record<string, HTMLElement | null>>({})

  const sections = [
    { id: "about", component: About },
    { id: "education", component: Education },
    { id: "experience", component: Experience },
    { id: "interests", component: Interests },
    { id: "publications", component: Publications },
    { id: "skills", component: Skills },
    { id: "leadership", component: Leadership },
    { id: "certificates", component: Certificates },
    { id: "contact", component: Contact },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = sectionsRef.current[section.id]
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    setIsScrolling(true)
    const element = sectionsRef.current[sectionId]
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setTimeout(() => setIsScrolling(false), 500)
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeSection={activeSection} onSectionClick={scrollToSection} />
      <main className="flex-1 w-full overflow-y-auto md:ml-0">
        <Hero />
        <div className="space-y-0">
          {sections.map((section) => {
            const Component = section.component
            return (
              <div
                key={section.id}
                ref={(el) => {
                  if (el) sectionsRef.current[section.id] = el
                }}
              >
                <Component />
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}

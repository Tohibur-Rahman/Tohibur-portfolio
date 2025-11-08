import { ExternalLink } from "lucide-react"

export default function Certificates() {
  const certificates = [
    {
      title: "ICERIE 2025",
      issuer: "Research Paper Presentation",
      description:
        "Participated and presented research paper on analytical modeling of p-channel Double-Gate Junctionless FETs.",
      /* Added certificate links */
      link: "https://drive.google.com/file/d/1GOZwLAaQK4SgXDwF1C6TLszDIoGt9h-c/view?usp=sharing",
    },
    {
      title: "IEEE CS BDC Summer Symposium 2025",
      issuer: "Conference Abstract Presentation",
      description:
        "Accepted and presented abstract on threshold voltage and depletion width analysis in advanced semiconductor devices.",
      link: "https://drive.google.com/file/d/1LDuRkvsRBsRkpNQ3rxGzuAddCXONpbQu/view?usp=sharing",
    },
    {
      title: "Sports Secretary",
      issuer: "EEE Society, SUST",
      description:
        "Served as Sports Secretary of the EEE Society, organizing and managing all sports-related activities.",
      link: "https://drive.google.com/file/d/1Fuhow3E5snYIQQuE4sJgqhpUitX_fE5H/view?usp=sharing",
    },
    {
      title: "Industrial Training",
      issuer: "Training Institute for Chemical Industries (TICI)",
      description:
        "Completed industrial training program covering practical applications in chemical industry processes and safety protocols.",
      link: "https://drive.google.com/file/d/1VHqjmdrAHeAJbY0xsBGja149Ecv-j3qO/view?usp=sharing",
    },
    {
      title: "Assistant Sports Secretary",
      issuer: "EEE Society, SUST",
      description:
        "Served as Assistant Sports Secretary of the EEE Society, supporting sports event organization and management.",
      link: "https://drive.google.com/file/d/1RwqTwj1E11cvJ1-5gjuX3rYD_tLpLq1O/view?usp=sharing",
    },
  ]

  return (
    <section className="md:ml-72 px-6 md:px-12 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          Certificates
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 border border-border hover:border-accent/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-lg font-bold text-foreground">{cert.title}</h3>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-md text-primary hover:bg-primary/10 transition-colors flex-shrink-0"
                    aria-label="View certificate"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
              <p className="text-accent font-medium text-sm mb-3">{cert.issuer}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { ExternalLink } from "lucide-react"

export default function Publications() {
  const publications = [
    {
      title:
        "Analytical Modeling and Validation of Threshold Voltage in p-Channel Double-Gate Junctionless Field Effect Transistors",
      authors: "M. Mandol, G. S. Hasan, and M. M. R. Adnan",
      conference: "8th International Conference on Engineering Research, Innovation and Education (ICERIE 2025)",
      status: "Accepted",
      type: "Conference Paper",
      /* Added link to paper */
      link: "https://www.researchgate.net/publication/391007249_Analytical_Modeling_and_Validation_of_Threshold_Voltage_in_p-_Channel_Double-Gate_Junction_less_Filed_Effect_Transistors",
    },
    {
      title:
        "Analytical Modeling and Validation of Threshold Voltage and Depletion Width in p-Channel Double-Gate Junctionless FETs with and without Stack Oxide",
      authors: "M. Mandol, G. S. Hasan, and M. M. R. Adnan",
      conference: "IEEE CS BDC Summer Symposium 2025",
      status: "Abstract Accepted & Presented",
      type: "Conference Abstract",
      /* Added link to abstract */
      link: "https://www.researchgate.net/publication/394007855_Analytical_Modeling_and_Validation_of_Threshold_Voltage_and_Depletion_Width_in_p-Channel_Double-Gate_Junctionless_FETs_with_and_without_Stack_Oxide",
    },
  ]

  return (
    <section className="md:ml-72 px-6 md:px-12 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          Publications
        </h2>

        <div className="space-y-6">
          {publications.map((pub, index) => (
            <div key={index} className="bg-card rounded-lg p-8 border border-border">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-lg font-bold text-foreground leading-tight">{pub.title}</h3>
                <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full flex-shrink-0 whitespace-nowrap">
                  {pub.type}
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-2">{pub.authors}</p>
              <p className="text-accent font-medium text-sm mb-3">{pub.conference}</p>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="text-sm text-muted-foreground">{pub.status}</span>
                </div>
                {pub.link && (
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1 text-sm text-primary hover:bg-primary/10 rounded-md transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Paper
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

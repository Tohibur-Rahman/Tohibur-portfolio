export default function Leadership() {
  const positions = [
    {
      title: "Vice President",
      organization: "EEE Society, SUST",
      period: "Mar 2024 - July 2025",
      description:
        "The highest position in the EEE Society among students, leading events, initiatives, and representing the society in academic and extracurricular matters.",
    },
    {
      title: "Sports Secretary",
      organization: "EEE Society, SUST",
      period: "Mar 2023 - Mar 2024",
      description:
        "The top role in sports in the EEE Society, organizing and coordinating all sports-related activities and competitions.",
    },
    {
      title: "Assistant Sports Secretary",
      organization: "EEE Society, SUST",
      period: "Mar 2022 - Mar 2023",
      description:
        "Supporting the sports secretary in organizing sports events and managing athletic activities within the society.",
    },
    {
      title: "Senior Executive",
      organization: "MEDA (Majhian Education Development Association)",
      period: "2021 - 2024",
      description: "Contributing to educational development initiatives and community outreach programs.",
    },
  ]

  return (
    <section className="md:ml-72 px-6 md:px-12 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          Leadership
        </h2>

        <div className="space-y-4">
          {positions.map((position, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-3">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{position.title}</h3>
                  <p className="text-accent font-medium">{position.organization}</p>
                </div>
                <p className="text-sm text-muted-foreground">{position.period}</p>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{position.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

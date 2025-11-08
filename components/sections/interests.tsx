export default function Interests() {
  const interests = [
    {
      category: "Research Interests",
      items: [
        "Semiconductor Devices",
        "Compact Modeling",
        "Photonics",
        "Electronics",
        "Biosensors",
        "Nanoelectronics",
        "VLSI",
        "TCAD Simulations",
      ],
    },
    {
      category: "Technical Focus",
      items: [
        "Device Physics",
        "Analytical Modeling",
        "Circuit Simulation",
        "Advanced Materials",
        "Emerging Technologies",
        "Quantum Electronics",
      ],
    },
    {
      category: "Academic Interests",
      items: [
        "Research & Development",
        "Innovation",
        "Problem Solving",
        "Technical Writing",
        "Mentoring & Teaching",
        "Collaborative Projects",
      ],
    },
  ]

  return (
    <section className="md:ml-72 px-6 md:px-12 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          Interests
        </h2>

        <div className="space-y-8">
          {interests.map((interest, index) => (
            <div key={index} className="bg-card rounded-lg p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">{interest.category}</h3>
              <div className="flex flex-wrap gap-3">
                {interest.items.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm border border-accent/20 hover:border-accent/40 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

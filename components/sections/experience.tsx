export default function Experience() {
  const experiences = [
    {
      title: "Undergraduate Thesis Student",
      organization: "Department of EEE, SUST",
      period: "Mar 2024 – July 2025",
      supervisor: "Dr. Md. Mohsinur Rahman Adnan",
      responsibilities: [
        "Conducting analytical modeling of threshold voltage and depletion width for p-channel Double-Gate Junctionless Field Effect Transistors (DG-JLFETs), with and without high-k stack oxide.",
        "Developed a compact analytical model and verified it using Silvaco ATLAS TCAD simulation.",
        "Investigated the effects of gate stack configuration, channel geometry, and oxide thickness on device electrostatics and performance.",
      ],
    },
    {
      title: "Research Assistant",
      organization: "Department of EEE, SUST",
      period: "August 2025 - Present",
      supervisor: "Md. Shariful Islam",
      /* Updated Research Assistant text with new description */
      responsibilities: [
        "Conducting analytical modeling and simulation of hetero-channel micro/nano-structured biosensor devices to evaluate and improve biomolecule detection sensitivity.",
        "Examining sensitivity variations by analyzing how different biomolecule binding conditions influence device electrostatics and overall sensing response.",
        "Developing a compact analytical framework to accurately predict and optimize sensitivity performance across various biosensor channel configurations and biomolecule interaction scenarios.",
      ],
    },
    {
      title: "Physics Instructor (Part-time)",
      organization: "Multiple Coaching Centers",
      location: "Sylhet, Bangladesh",
      period: "2021 – 2024",
      responsibilities: [
        "Taught Physics (A level, HSC level) with a focus on Mechanics, Waves, and Electricity & Magnetism.",
        "Mentored 500+ students; recognized for concept-driven teaching style and student success rates.",
      ],
      note: "Omeca | Creative | Newlight | Nucleus | Prochesta Coaching Centers",
    },
  ]

  return (
    <section className="md:ml-72 px-6 md:px-12 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          Experience
        </h2>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-card rounded-lg p-8 border border-border">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                  <p className="text-accent font-medium mt-1">{exp.organization}</p>
                  {exp.location && <p className="text-sm text-muted-foreground">{exp.location}</p>}
                  {exp.supervisor && <p className="text-sm text-muted-foreground">Supervisor: {exp.supervisor}</p>}
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">{exp.period}</p>
                </div>
              </div>

              {exp.note && <p className="text-xs text-muted-foreground mb-4 italic">{exp.note}</p>}

              <ul className="space-y-2">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex gap-3 text-muted-foreground">
                    <span className="text-primary font-bold mt-1 flex-shrink-0">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

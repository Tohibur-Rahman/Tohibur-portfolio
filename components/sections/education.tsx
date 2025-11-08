export default function Education() {
  const education = [
    {
      degree: "B.Sc. in Electrical and Electronic Engineering",
      institution: "Shahjalal University of Science & Technology (SUST)",
      location: "Bangladesh",
      period: "Feb 2020 – July 2025",
      cgpa: "3.23/4.00",
      relevantCourses: [
        "Semiconductor Devices",
        "Analog & Digital Electronics",
        "Solid-State Devices",
        "VLSI",
        "Control System 1",
        "Digital Signal Processing",
        "Electromagnetic Fields & Waves",
        "Microprocessors",
        "Probability and Statistics",
      ],
    },
  ]

  return (
    <section className="md:ml-72 px-6 md:px-12 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          Education
        </h2>

        {education.map((edu, index) => (
          <div key={index} className="bg-card rounded-lg p-8 border border-border mb-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-foreground">{edu.degree}</h3>
                <p className="text-accent font-medium mt-1">{edu.institution}</p>
                <p className="text-sm text-muted-foreground">{edu.location}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">{edu.period}</p>
                <p className="text-accent font-medium mt-1">CGPA: {edu.cgpa}</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-3">Relevant Courses:</p>
              <div className="flex flex-wrap gap-2">
                {edu.relevantCourses.map((course, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

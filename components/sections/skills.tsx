export default function Skills() {
  const skills = {
    "Simulation & Tools": [
      /* Changed "Silvaco ATLAS TCAD" to "TCAD" and added "COMSOL" */
      "TCAD",
      "COMSOL",
      "LTSpice",
      "Simulink",
      "Origin",
      "Multisim",
      "Proteus",
    ],
    Programming: ["Python (basic)", "MATLAB", "C/C++", "LaTeX", "Emu8086"],
    Documentation: ["MS Word", "PowerPoint", "MS Excel", "Zotero"],
    Hardware: ["Arduino", "Verilog", "Breadboard Prototyping", "PLC"],
    Languages: ["Bengali (Native)", "English (Proficient)", "Hindi (Basic)"],
  }

  return (
    <section className="md:ml-72 px-6 md:px-12 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-card rounded-lg p-6 border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-primary/10 text-primary text-sm rounded-md border border-primary/20 hover:border-primary/40 transition-colors cursor-default"
                  >
                    {skill}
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

export default function About() {
  return (
    <section className="md:ml-72 px-6 md:px-12 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 flex items-center gap-3">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          About
        </h2>
        <div className="bg-card rounded-lg p-8 border border-border">
          <p className="text-muted-foreground leading-relaxed mb-6">
            I am an Electrical and Electronic Engineer from Shahjalal University of Science & Technology (SUST),
            Bangladesh, with a strong passion for research and innovation in semiconductor technology. Currently
            finalizing my B.Sc. degree with a CGPA of 3.23/4.00, I have developed extensive expertise in semiconductor
            devices, compact modeling, and advanced simulation techniques.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            More recently, I have been working on analytical modeling and sensitivity optimization of hetero-channel
            micro/nano-structured biosensors, where I investigated the effect of different biomolecule binding
            conditions on device characteristics and sensitivity performance. Additionally, I have participated in two
            conferences where I presented my research. Among these, one conference paper has been published, one
            abstract has been accepted and presented, and I currently have one journal manuscript under review.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Alongside my research activities, I have also mentored and taught more than 500 students as a physics
            instructor, contributing to academic growth and conceptual understanding at the intermediate level.
          </p>
        </div>
      </div>
    </section>
  )
}

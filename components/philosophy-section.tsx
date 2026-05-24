import { Leaf, Heart, Star } from "lucide-react"

export function PhilosophySection() {
  const values = [
    {
      icon: Leaf,
      title: "지속 가능한 패션",
      description: "환경을 생각하는 지속 가능한 소재와 공정을 통해 미래 세대를 위한 패션을 만들어갑니다."
    },
    {
      icon: Heart,
      title: "장인의 손길",
      description: "숙련된 장인들의 섬세한 손길로 하나하나 정성을 담아 제작됩니다."
    },
    {
      icon: Star,
      title: "시대를 초월한 디자인",
      description: "트렌드를 넘어 오랜 시간 사랑받을 수 있는 클래식한 디자인을 추구합니다."
    }
  ]

  return (
    <section id="philosophy" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-sm text-accent tracking-widest uppercase font-medium">Our Philosophy</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight text-foreground">
            혁신, 지속 가능성,
            <br />
            <span className="italic">그리고 효율성</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            MAISON은 패션의 본질에 대해 끊임없이 질문합니다.
            우리의 철학은 세 가지 핵심 가치에 기반합니다.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="p-8 bg-card border border-border rounded-sm hover:border-accent/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <value.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="mt-6 font-serif text-xl text-foreground">{value.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed text-sm">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-24 text-center border-t border-b border-border py-16">
          <p className="font-serif text-2xl md:text-3xl italic text-foreground max-w-3xl mx-auto leading-relaxed">
            {'"패션은 단순히 옷이 아닙니다. 그것은 우리가 세상에 보여주는 우리 자신의 이야기입니다."'}
          </p>
          <p className="mt-6 text-sm text-muted-foreground tracking-widest uppercase">
            — Kim Soo-yeon, Founder & Creative Director
          </p>
        </div>
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm text-accent tracking-widest uppercase font-medium">About Us</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight text-foreground">
              패션의 새로운 기준을
              <br />
              <span className="italic">제시합니다</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              2015년 서울에서 시작된 MAISON은 한국 패션의 정수를 담아
              세계로 나아가고 있습니다. 우리는 단순한 옷을 넘어,
              입는 사람의 이야기와 감성을 담은 패션을 만듭니다.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              최고의 소재와 장인정신으로 탄생한 각 제품은
              시간이 지나도 변치 않는 가치를 지닙니다.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-secondary rounded-sm overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-muted to-secondary flex items-center justify-center">
                <span className="font-serif text-6xl text-muted-foreground/30">M</span>
              </div>
            </div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/10 rounded-sm" />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-12">
          <div className="text-center">
            <span className="font-serif text-4xl md:text-5xl text-foreground">10+</span>
            <p className="mt-2 text-sm text-muted-foreground tracking-wide">Years of Excellence</p>
          </div>
          <div className="text-center">
            <span className="font-serif text-4xl md:text-5xl text-foreground">50K+</span>
            <p className="mt-2 text-sm text-muted-foreground tracking-wide">Happy Customers</p>
          </div>
          <div className="text-center">
            <span className="font-serif text-4xl md:text-5xl text-foreground">100+</span>
            <p className="mt-2 text-sm text-muted-foreground tracking-wide">Unique Designs</p>
          </div>
          <div className="text-center">
            <span className="font-serif text-4xl md:text-5xl text-foreground">15+</span>
            <p className="mt-2 text-sm text-muted-foreground tracking-wide">Global Partners</p>
          </div>
        </div>
      </div>
    </section>
  )
}

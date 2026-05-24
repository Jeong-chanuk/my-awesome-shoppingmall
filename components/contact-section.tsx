"use client"

import { Mail, MapPin, Phone, Instagram, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <span className="text-sm text-accent tracking-widest uppercase font-medium">Contact Us</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight text-foreground">
              함께 이야기
              <br />
              <span className="italic">나눠요</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              MAISON과 함께하고 싶으시다면 언제든 연락해주세요.
              협업, 제휴, 또는 단순한 문의까지 모든 이야기를 환영합니다.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Address</h4>
                  <p className="mt-1 text-muted-foreground text-sm">
                    서울특별시 강남구 압구정로 123<br />
                    MAISON Building 5F
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Email</h4>
                  <p className="mt-1 text-muted-foreground text-sm">
                    contact@maison.co.kr
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Phone</h4>
                  <p className="mt-1 text-muted-foreground text-sm">
                    02-1234-5678
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <Button variant="outline" size="icon" className="rounded-full border-foreground/20">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full border-foreground/20">
                <Facebook className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="bg-card border border-border rounded-sm p-8">
            <h3 className="font-serif text-2xl text-foreground">메시지 보내기</h3>
            <form className="mt-6 space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm text-foreground mb-2">Name</label>
                <input 
                  type="text" 
                  id="name"
                  className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:ring-1 focus:ring-accent text-foreground placeholder:text-muted-foreground"
                  placeholder="홍길동"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-foreground mb-2">Email</label>
                <input 
                  type="email" 
                  id="email"
                  className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:ring-1 focus:ring-accent text-foreground placeholder:text-muted-foreground"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-foreground mb-2">Message</label>
                <textarea 
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:ring-1 focus:ring-accent text-foreground placeholder:text-muted-foreground resize-none"
                  placeholder="문의 내용을 입력해주세요"
                />
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6">
                SEND MESSAGE
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

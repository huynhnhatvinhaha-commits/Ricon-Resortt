"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <div className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">Liên Hệ</div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Đặt Phòng Hoặc
              <br />
              Liên Hệ Với Chúng Tôi
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              Hãy để chúng tôi giúp bạn lên kế hoạch cho kỳ nghỉ hoàn hảo. Đội ngũ của chúng tôi luôn sẵn sàng hỗ trợ
              bạn 24/7.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Địa Chỉ</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    123 Đường Biển Xanh, Phường Mỹ An
                    <br />
                    Quận Ngũ Hành Sơn, Đà Nẵng
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Điện Thoại</h3>
                  <p className="text-muted-foreground">+84 236 3999 888</p>
                  <p className="text-muted-foreground">+84 905 123 456</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <p className="text-muted-foreground">info@riconresort.vn</p>
                  <p className="text-muted-foreground">booking@riconresort.vn</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-lg border border-border">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Họ và Tên
                  </label>
                  <Input id="name" placeholder="Nguyễn Văn A" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Số Điện Thoại
                  </label>
                  <Input id="phone" type="tel" placeholder="0905 123 456" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input id="email" type="email" placeholder="email@example.com" />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkin" className="block text-sm font-medium mb-2">
                    Ngày Nhận Phòng
                  </label>
                  <Input id="checkin" type="date" />
                </div>
                <div>
                  <label htmlFor="checkout" className="block text-sm font-medium mb-2">
                    Ngày Trả Phòng
                  </label>
                  <Input id="checkout" type="date" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Lời Nhắn
                </label>
                <Textarea id="message" placeholder="Cho chúng tôi biết yêu cầu đặc biệt của bạn..." rows={4} />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Gửi Yêu Cầu
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

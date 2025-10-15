import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/luxury-resort-with-infinity-pool-overlooking-ocean.jpg" alt="Ricon Resort" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 text-balance leading-tight">
          Thiên Đường Nghỉ Dưỡng
          <br />
          Đẳng Cấp Thế Giới
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
          Trải nghiệm sự sang trọng tuyệt đối tại Ricon Resort, nơi thiên nhiên hòa quyện cùng kiến trúc đẳng cấp
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-base px-8 py-6">
            Khám Phá Ngay
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base px-8 py-6 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
          >
            Xem Video
          </Button>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white animate-bounce">
        <ChevronDown size={32} />
      </a>
    </section>
  )
}

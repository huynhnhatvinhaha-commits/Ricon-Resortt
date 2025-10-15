import { Facebook, Instagram, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">RICON RESORT</h3>
            <p className="text-primary-foreground/80 leading-relaxed mb-4">
              Thiên đường nghỉ dưỡng đẳng cấp thế giới tại Việt Nam
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Liên Kết</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#about" className="hover:text-primary-foreground transition-colors">
                  Giới Thiệu
                </a>
              </li>
              <li>
                <a href="#rooms" className="hover:text-primary-foreground transition-colors">
                  Phòng & Suite
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-primary-foreground transition-colors">
                  Tiện Nghi
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-primary-foreground transition-colors">
                  Thư Viện
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Dịch Vụ</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Đặt Phòng</li>
              <li>Nhà Hàng</li>
              <li>Spa & Massage</li>
              <li>Hội Nghị & Sự Kiện</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Liên Hệ</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li className="flex items-start gap-2">
                <Phone size={18} className="mt-0.5 flex-shrink-0" />
                <span>+84 236 3999 888</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={18} className="mt-0.5 flex-shrink-0" />
                <span>info@riconresort.vn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/60 text-sm">
          <p>&copy; 2025 Ricon Resort. Bảo lưu mọi quyền.</p>
        </div>
      </div>
    </footer>
  )
}

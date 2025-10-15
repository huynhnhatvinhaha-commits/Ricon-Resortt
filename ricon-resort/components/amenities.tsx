import { Waves, Utensils, Dumbbell, Space as Spa, Wine, Car } from "lucide-react"

export function Amenities() {
  const amenities = [
    {
      icon: Waves,
      title: "Hồ Bơi Vô Cực",
      description: "Hồ bơi ngoài trời với view biển tuyệt đẹp",
    },
    {
      icon: Utensils,
      title: "Nhà Hàng Cao Cấp",
      description: "Ẩm thực đa quốc gia do chef chuyên nghiệp",
    },
    {
      icon: Spa,
      title: "Spa & Massage",
      description: "Dịch vụ chăm sóc sức khỏe và làm đẹp",
    },
    {
      icon: Dumbbell,
      title: "Phòng Gym",
      description: "Trang thiết bị hiện đại, mở cửa 24/7",
    },
    {
      icon: Wine,
      title: "Bar & Lounge",
      description: "Không gian thư giãn với đồ uống cao cấp",
    },
    {
      icon: Car,
      title: "Đưa Đón Sân Bay",
      description: "Dịch vụ xe riêng miễn phí",
    },
  ]

  return (
    <section id="amenities" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <div className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">Tiện Nghi</div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Trải Nghiệm Đẳng Cấp
            <br />
            Mọi Tiện Nghi
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Ricon Resort cung cấp đầy đủ các tiện nghi hiện đại để đảm bảo kỳ nghỉ của bạn thật hoàn hảo
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity) => (
            <div
              key={amenity.title}
              className="group p-8 rounded-lg bg-card hover:bg-accent/5 transition-colors duration-300 border border-border"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                <amenity.icon size={32} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">{amenity.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

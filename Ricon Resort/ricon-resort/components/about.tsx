import { Sparkles, Award, Heart } from "lucide-react"

export function About() {
  const features = [
    {
      icon: Sparkles,
      title: "Sang Trọng",
      description: "Thiết kế tinh tế với nội thất cao cấp",
    },
    {
      icon: Award,
      title: "Đẳng Cấp",
      description: "Dịch vụ 5 sao được công nhận quốc tế",
    },
    {
      icon: Heart,
      title: "Tận Tâm",
      description: "Phục vụ chu đáo từng nhu cầu của bạn",
    },
  ]

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">Về Chúng Tôi</div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Nơi Mọi Khoảnh Khắc
              <br />
              Đều Đáng Nhớ
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-pretty">
              Ricon Resort là điểm đến lý tưởng cho những ai tìm kiếm sự thư giãn tuyệt đối và trải nghiệm nghỉ dưỡng
              đẳng cấp. Với vị trí đắc địa, kiến trúc sang trọng và dịch vụ hoàn hảo, chúng tôi cam kết mang đến cho bạn
              những kỷ niệm khó quên.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              Từ những căn phòng được thiết kế tinh tế đến các tiện nghi hiện đại, mọi chi tiết tại Ricon Resort đều
              được chăm chút kỹ lưỡng để đảm bảo sự hài lòng tuyệt đối của quý khách.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mb-3">
                    <feature.icon size={24} />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src="/luxury-resort-lobby-with-elegant-interior-design.jpg"
                alt="Ricon Resort Interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/20 rounded-lg -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}

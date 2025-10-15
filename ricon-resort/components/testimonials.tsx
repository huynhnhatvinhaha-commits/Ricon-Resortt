import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Nguyễn Minh Anh",
      location: "Hà Nội",
      rating: 5,
      comment:
        "Kỳ nghỉ tuyệt vời nhất từ trước đến nay! Dịch vụ hoàn hảo, phòng ốc sang trọng và nhân viên rất thân thiện. Chắc chắn sẽ quay lại.",
      avatar: "/professional-woman-portrait.png",
    },
    {
      name: "Trần Văn Hùng",
      location: "TP. Hồ Chí Minh",
      rating: 5,
      comment:
        "Resort đẹp không tì vết! View biển tuyệt đẹp, đồ ăn ngon và spa rất chuyên nghiệp. Đáng từng đồng bỏ ra.",
      avatar: "/professional-man-portrait.png",
    },
    {
      name: "Lê Thị Hương",
      location: "Đà Nẵng",
      rating: 5,
      comment:
        "Không gian yên tĩnh, riêng tư và sang trọng. Ricon Resort là nơi lý tưởng cho kỳ nghỉ dưỡng cùng gia đình.",
      avatar: "/professional-woman-smiling.png",
    },
  ]

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <div className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">Đánh Giá</div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Khách Hàng Nói Gì
            <br />
            Về Chúng Tôi
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={18} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed text-pretty">"{testimonial.comment}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

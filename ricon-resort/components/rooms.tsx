import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Maximize, Wifi } from "lucide-react"

export function Rooms() {
  const rooms = [
    {
      name: "Phòng Deluxe",
      image: "/luxury-hotel-deluxe-room-with-ocean-view.jpg",
      price: "3.500.000",
      guests: "2 người",
      size: "35m²",
      description: "Phòng sang trọng với view biển tuyệt đẹp",
    },
    {
      name: "Phòng Suite",
      image: "/luxury-hotel-suite.png",
      price: "6.500.000",
      guests: "4 người",
      size: "65m²",
      description: "Suite rộng rãi với phòng khách riêng biệt",
    },
    {
      name: "Villa Biển",
      image: "/luxury-beachfront-villa-with-private-pool.jpg",
      price: "12.000.000",
      guests: "6 người",
      size: "120m²",
      description: "Villa riêng tư với hồ bơi và bãi biển riêng",
    },
  ]

  return (
    <section id="rooms" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <div className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">Phòng & Suite</div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Không Gian Nghỉ Dưỡng
            <br />
            Đẳng Cấp
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Lựa chọn phòng nghỉ phù hợp với nhu cầu của bạn, từ phòng Deluxe sang trọng đến Villa riêng tư
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card key={room.name} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={room.image || "/placeholder.svg"}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif text-2xl font-bold mb-2">{room.name}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{room.description}</p>

                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{room.guests}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize size={16} />
                    <span>{room.size}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Wifi size={16} />
                    <span>WiFi</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <div className="text-sm text-muted-foreground">Từ</div>
                    <div className="font-serif text-2xl font-bold text-accent">
                      {room.price}₫<span className="text-sm font-normal text-muted-foreground">/đêm</span>
                    </div>
                  </div>
                  <Button>Đặt Ngay</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

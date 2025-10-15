export function Gallery() {
  const images = [
    {
      src: "/luxury-resort-exterior-architecture-at-golden-hour.jpg",
      alt: "Kiến trúc Resort",
      span: "md:col-span-2",
    },
    {
      src: "/luxury-resort-infinity-pool-overlooking-ocean.jpg",
      alt: "Hồ bơi vô cực",
    },
    {
      src: "/luxury-resort-spa-treatment-room.jpg",
      alt: "Spa",
    },
    {
      src: "/luxury-resort-fine-dining-restaurant-interior.jpg",
      alt: "Nhà hàng",
    },
    {
      src: "/luxury-resort-beach-sunset-view.jpg",
      alt: "Bãi biển",
      span: "md:col-span-2",
    },
  ]

  return (
    <section id="gallery" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <div className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">Thư Viện Ảnh</div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Khám Phá Vẻ Đẹp
            <br />
            Ricon Resort
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div key={index} className={`group relative aspect-[4/3] overflow-hidden rounded-lg ${image.span || ""}`}>
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-medium text-lg">{image.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

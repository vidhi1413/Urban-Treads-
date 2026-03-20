export default function Fabrics() {
  const fabrics = [
    {
      name: "Cotton",
      desc: "Soft, breathable and perfect for daily wear.",
      img: "/fabric1.jpg",
    },
    {
      name: "Wool",
      desc: "Warm and premium for winter collection.",
      img: "/fabric2.jpg",
    },
    {
      name: "Polyester",
      desc: "Durable and wrinkle-resistant fabric.",
      img: "/fabric3.jpg",
    },
    {
      name: "Linen",
      desc: "Lightweight and ideal for summer.",
      img: "/fabric4.jpg",
    },
  ];

  return (
    <section className="fabrics">
      <h2>Our Fabrics</h2>

      <div className="fabric-grid">
        {fabrics.map((item, i) => (
          <div key={i} className="fabric-card">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
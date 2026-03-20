export default function Services() {
  const data = [
    {
      title: "Premium Quality",
      desc: "Crafted with top-tier fabrics for ultimate comfort.",
    },
    {
      title: "Fast Delivery",
      desc: "Get your order delivered quickly and safely.",
    },
    {
      title: "Easy Returns",
      desc: "7-day hassle-free return policy.",
    },
    {
      title: "Custom Styling",
      desc: "Personalized outfit recommendations.",
    },
  ];

  return (
    <section className="services">
      <h2>Why Choose Urban Treads</h2>

      <div className="service-grid">
        {data.map((item, i) => (
          <div key={i} className="service-card">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
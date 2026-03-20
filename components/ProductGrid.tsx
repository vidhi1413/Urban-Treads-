"use client";
import { motion } from "framer-motion";

export default function ProductGrid() {
  const products = [
    { img: "/p1.jpg", name: "Urban Hoodie", price: "$59" },
    { img: "/p2.jpg", name: "Street Jacket", price: "$89" },
    { img: "/p3.jpg", name: "Black Tee", price: "$29" },
    { img: "/p4.jpg", name: "Cargo Pants", price: "$69" },
  ];

  return (
    <section className="products">
      <h2>Latest Drop</h2>

      <div className="grid">
        {products.map((item, i) => (
          <motion.div
            key={i}
            className="card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
          >
            <img src={item.img} alt="" />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
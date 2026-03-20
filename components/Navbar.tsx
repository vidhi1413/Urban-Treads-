"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="nav">
      <h1 className="logo">URBAN TREADS</h1>

      <div className="links">
        <Link href="/">Home</Link>
        <Link href="/services">Shop</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>

      <button className="btn">Cart</button>
    </nav>
  );
}
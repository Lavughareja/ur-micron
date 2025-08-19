import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about">
      <section className="about-intro">
        <h2>About UR MICRON</h2>
        <p>
          UR MICRON is a trusted supplier of <strong>high-quality raw materials</strong>
          specifically tailored for the <strong>tile manufacturing industry</strong>. 
          Based in <strong>Morbi, Gujarat</strong> — the heart of India’s ceramic hub — 
          we proudly supply premium <strong>Soda Feldspar Powder</strong> and other minerals 
          to leading tile factories across the region.
        </p>
        <p>
          Our materials are chosen for their <strong>purity</strong>, 
          <strong>uniform particle size</strong>, and <strong>reliable performance</strong>, 
          helping manufacturers create tiles that are not only durable and beautiful 
          but also sustainable.
        </p>
      </section>

      <section className="materials">
        <h3>Our Raw Materials for Tiles</h3>
        <ul>
          <li>
            <strong>Location:</strong> Based in Morbi, Gujarat — a major hub for ceramic and glass manufacturing.
          </li>
          <li>
            <strong>Products:</strong> Supplies minerals like <strong>Quartz</strong> (lumps and powder) 
            and <strong>Feldspar</strong>, including high-grade <strong>Soda Feldspar Powder</strong>.
          </li>
          <li>
            <strong>Industry Focus:</strong> Serving primarily the ceramic and glass manufacturing sectors.
          </li>
          <li>
            <strong>Quality Commitment:</strong> Maintains strict quality control in every production stage.
          </li>
          <li>
            <strong>Experience:</strong> Years of expertise in mineral processing and supply.
          </li>
          <li>
            <strong>Global Reach:</strong> Trusted by customers across multiple countries.
          </li>
          <li>
            <strong>Customer Satisfaction:</strong> Dedicated to timely delivery and dependable service.
          </li>
        </ul>
      </section>

      <section className="about-values">
        <h3>Our Commitment</h3>
        <p>
          At UR MICRON, we focus on <strong>quality</strong>, 
          <strong>sustainability</strong>, and <strong>customer satisfaction</strong>. 
          By sourcing and processing the finest raw materials, 
          we help tile manufacturers in Morbi and beyond produce 
          premium products that meet <strong>international standards</strong>.
        </p>
      </section>
    </div>
  );
}

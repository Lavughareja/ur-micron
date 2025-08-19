import React from "react";
import "./Home.css";
import materialPhoto from "../assets/Material_3.jpg"; // Using your asset photo

export default function Home() {
  return (
    <div className="home">
      <section className="product-showcase">
        <div className="product-image">
          <img src={materialPhoto} alt="Soda Feldspar Powder" />
        </div>
        <div className="product-text">
          <h2>Soda Feldspar Powder</h2>
          <p>
            UR MICRON offers <strong>high-quality Soda Feldspar Powder</strong>{" "}
            for industries such as <strong>ceramics</strong>,{" "}
            <strong>glass</strong>,<strong>paints</strong>, and{" "}
            <strong>plastics</strong>. Known for its
            <strong>purity</strong>, uniform particle size, and excellent
            fluxing properties, it enhances product <strong>strength</strong>,
            <strong>thermal resistance</strong>, and{" "}
            <strong>surface finish</strong>, ensuring consistent results in
            every batch.
          </p>
          <p>
            With <strong>low iron content</strong> and a precisely controlled
            composition, our Soda Feldspar Powder supports superior glaze
            quality, stable firing performance, and improved durability. It is a
            trusted choice for manufacturers seeking <strong>quality</strong>,
            <strong>efficiency</strong>, and long-term reliability.
          </p>
          <p>
            <strong>Contact us today</strong> to learn more, request samples, or
            discuss bulk supply options tailored to your production needs.
          </p>
        </div>
      </section>
    </div>
  );
}

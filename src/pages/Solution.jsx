import React from "react";
import { Link } from "react-router-dom";

export default function Solution() {
  return (
    <div>
      <section style={{ maxWidth: 900, margin: "0 auto" }}>
        <img
          src="/images/rechargebasin.jpg"
          alt="Recharge basin example"
          style={{
            width: "100%",
            height: 250,
            objectFit: "contain",
            borderRadius: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        />
        <h2 style={{ marginTop: 16 }}>The Solution</h2>
        <p>
          Water issues can’t be fixed overnight, but smarter planning and better
          use of wet-year water can make a real difference. Our project focuses
          on helping farmers decide when building a <strong> recharge basin </strong>
          makes sense. It tuens unused land into a way to store water underground
          for dry years.
        </p>
      </section>
      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>What We’re Building</h3>
        <p>
          We’re creating a simple <strong>ROI calculator</strong> that estimates
          whether a recharge project could pay off based on acreage, soil type,
          and cost. It’s not a full engineering model which is just a quick, honest tool
          to guide better water decisions.
        </p>
      </section>

      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>Why It Matters</h3>
        <ul>
          <li>Stores excess water instead of letting it run off.</li>
          <li>Improves groundwater stability for the community.</li>
          <li>Gives farmers a clear financial picture before they invest.</li>
        </ul>
      </section>

      <section style={{ maxWidth: 900, margin: "24px auto", textAlign: "center" }}>
        <p style={{ marginBottom: 12 }}>
          Ready to see if recharge could work for your land?
        </p>
        <Link
          to="/calculator"
          style={{
            display: "inline-block",
            padding: "10px 16px",
            borderRadius: 10,
            background: "#004aad",
            color: "#fff",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Try the ROI Calculator
        </Link>
      </section>
    </div>
  );
}

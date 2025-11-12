import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={wrapper}>
      <section style={section}>
        <div style={heroBox}>
          <img
            src="/images/trees.jpg"
            alt="Orchard windbreak and recharge area"
            style={heroImg}
          />
        </div>

        <h2>Reality check: a lot of farmers are getting squeezed</h2>
        <p>
          Drought cycles, pumping limits, higher electricity rates, and tighter regulations are
          pushing margins down. Groundwater sustainability plans (GSPs) aren’t going away, and
          surface allocations are unpredictable. Bottom line: if you aren’t actively improving
          water efficiency or banking wet-year water, you’re leaving money and long-term
          security on the table.
        </p>
      </section>

      <section style={section}>
        <h3>What’s actually hurting growers right now</h3>
        <ul>
          <li><strong>Volatile water supply:</strong> allocations change, canals run dry, wells face pumping cutbacks.</li>
          <li><strong>Rising costs:</strong> per-acre water cost and kWh rates creep up every season.</li>
          <li><strong>Regulatory pressure:</strong> SGMA constraints, local agency fees, and reporting overhead.</li>
          <li><strong>Aging infrastructure:</strong> leaky ditches, inefficient sets, uneven infiltration, wasted passes.</li>
          <li><strong>Unclear ROI:</strong> lots of “advice,” little math. Hard to justify capex without numbers.</li>
        </ul>

        {/* supporting image */}
        <img
          src="/images/canal.jpg"
          alt="Irrigation canal and turnout gate"
          style={fluidImg}
        />
      </section>

      {/* What recharge basins solve */}
      <section style={section}>
        <h3>Where recharge basins actually help</h3>
        <p>
          A recharge basin is a controlled spot to spread water when it’s available (storm flows,
          class 2, flood releases) and put it underground for later. It’s not magic. It’s dirt,
          slope, infiltration rate, and timing. If the numbers pencil, you buy breathing room:
        </p>
        <ul>
          <li><strong>Bank wet-year water:</strong> reduce future pumping, keep trees alive through dry spells.</li>
          <li><strong>Lower long-run water cost per acre-foot:</strong> spread when cheap, use when expensive.</li>
          <li><strong>Improve groundwater conditions:</strong> help avoid stricter local curtailments later.</li>
          <li><strong>Stabilize yields:</strong> fewer stress events, less emergency spending.</li>
        </ul>

        <img
          src="/images/rechargebasin1.jpg"
          alt="Recharge basin with gentle slopes and freeboard"
          style={fluidImg}
        />
      </section>

      {/* What this tool does */}
      <section style={section}>
        <h3>What this tool gives you (no fluff)</h3>
        <ol>
          <li><strong>A quick ROI sanity check:</strong> plug acreage, soil type, and system cost—see if it pencils.</li>
          <li><strong>Transparent assumptions:</strong> you can swap in better local numbers later.</li>
          <li><strong>A starting point for design:</strong> if it looks good, you take it to your district/consultant.</li>
        </ol>
        <p style={{ marginTop: 8 }}>
          We’re not pretending this replaces a full feasibility study. It just answers the first
          question every grower asks: “Does this even make sense for my ground?”
        </p>
      </section>

      {/* Inputs you’ll need */}
      <section style={section}>
        <h3>What you need to know to get a decent estimate</h3>
        <ul>
          <li><strong>Acreage</strong> you’re considering for a basin or recharge area.</li>
          <li><strong>Soil type</strong> (Sandy / Loam / Clay) — infiltration rates matter.</li>
          <li><strong>Estimated system cost</strong> (earthwork, gates/turnouts, basic grading).</li>
          <li><strong>Your water price</strong> (if you have it) and any <em>expected</em> wet-year access.</li>
        </ul>
      </section>

      {/* CTA */}
      <section style={{ ...section, textAlign: "center" }}>
        <p style={{ marginBottom: 12 }}>
          If you’re serious about not getting blindsided next dry year, run the numbers now.
        </p>
        <Link
          to="/calculator"
          style={ctaBtn}
        >
          Open the ROI Calculator
        </Link>
        <div style={{ marginTop: 10 }}>
          <small>Or learn more about the <Link to="/solution">approach</Link> we use.</small>
        </div>
      </section>
    </div>
  );
}

const wrapper = {
  width: "100%",
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 5vw",          
  lineHeight: 1.6,
};

const section = {
  margin: "6vh 0",            
};

const heroBox = {
  borderRadius: 12,
  overflow: "hidden",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  marginBottom: 20,
};

const heroImg = {
  width: "100%",
  height: "clamp(200px, 40vh, 420px)", 
  objectFit: "cover",
};

const fluidImg = {
  width: "100%",
  height: "auto",             
  borderRadius: 8,
  marginTop: 12,
};

const ctaBtn = {
  display: "inline-block",
  padding: "12px 20px",
  borderRadius: 10,
  background: "#004aad",
  color: "#fff",
  textDecoration: "none",
  fontWeight: 700,
  transition: "opacity .15s",
};

import React from "react";
import { Link } from "react-router-dom";

export default function Problem() {
  return (
    <div>
      <section style={{ maxWidth: 900, margin: "0 auto" }}>
        <div
          style={{
            position: "relative",
            borderRadius: 12,
            overflow: "hidden",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src="/images/dry-field.jpg"
            alt="Drought-stressed field in the Central Valley"
            style={{ width: "100%", height: 280, objectFit: "cover" }}
          />
        </div>

        <h2 style={{ marginTop: 16 }}>About the Problem: why growers are getting squeezed</h2>
        <p>
          This isn’t theoretical. Water is volatile, costs creep up, and rules tighten. If you
          don’t get proactive with recharge and efficiency, you’re paying more for less stability.
          The pain isn’t just one thing—it’s the compound effect of supply, cost, regulation, and
          infrastructure that wasn’t built for the new normal.
        </p>
      </section>

      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>The pain stack (what’s actually hitting the bottom line)</h3>
        <ul>
          <li>
            <strong>Supply volatility:</strong> surface allocations swing year to year; wells face
            curtailments; storm flows come fast but not always where/when you need them.
          </li>
          <li>
            <strong>Rising costs:</strong> acre-foot prices, pumping energy (kWh), and assessments
            keep edging up, squeezing margin per acre.
          </li>
          <li>
            <strong>Regulatory pressure:</strong> SGMA implementation means tighter pumping
            allowances and reporting—do nothing and you lose flexibility later.
          </li>
          <li>
            <strong>Infrastructure drag:</strong> leaky conveyance, uneven fields, poor infiltration
            zones = wasted passes and wasted water.
          </li>
          <li>
            <strong>Unclear ROI:</strong> plenty of advice, almost no math—you can’t justify capex
            without a quick, transparent estimate.
          </li>
        </ul>

        <img
          src="/images/canal-low.jpg"
          alt="Low canal levels during a dry year"
          style={{
            width: "100%",
            maxHeight: 220,
            objectFit: "contain",
            borderRadius: 8,
            marginTop: 12,
          }}
        />
      </section>
      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>Why recharge basins are on the table now</h3>
        <p>
  Wet years still come around every year and the real question is whether you can <em>catch</em> that water
  and store it underground for later use. A recharge basin is a managed area where extra water
  can soak into the ground when it’s available. It’s mostly about dirt work, slope, and timing.
  If the setup makes sense, it helps keep your farm steady year after year:
</p>
<ul>
  <li><strong>Store water in wet years</strong> to prepare for dry ones.</li>
  <li><strong>Cut water costs</strong> by saving cheap water for later.</li>
  <li><strong>Ease regulations</strong> by helping restore local groundwater.</li>
  <li><strong>Keep crops healthy</strong> by avoiding drought stress.</li>
</ul>

      </section>

      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>What makes or breaks feasibility (no fluff)</h3>
        <ul>
          <li>
            <strong>Infiltration:</strong> Sandy infiltrates faster than clay. Poor infiltration =
            slow recharge = weak ROI.
          </li>
          <li>
            <strong>Access to flows:</strong> If you can’t get water in wet windows, the basin sits
            empty. Timing and conveyance matter.
          </li>
          <li>
            <strong>Area over depth:</strong> Spreading area often matters more than going deep;
            gentle slopes and consistent grades help.
          </li>
          <li>
            <strong>Capex vs. savings:</strong> Earthwork, gates/turnouts, maintenance vs. the
            value of banked water and avoided pumping.
          </li>
        </ul>
        <img
          src="/images/levee.jpg"
          alt="Gentle interior levee slopes for a recharge basin"
          style={{
            width: "100%",
            maxHeight: 220,
            objectFit: "contain",
            borderRadius: 8,
            marginTop: 12,
          }}
        />
      </section>

      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>What most growers actually need from a tool</h3>
        <ol>
          <li><strong>Quick sanity check:</strong> Will this pencil with my acres, soil, and costs?</li>
          <li><strong>Transparent assumptions:</strong> No black boxes—I can swap in my local numbers.</li>
          <li><strong>Next step clarity:</strong> If it looks good, what should I do next?</li>
        </ol>
        <p style={{ marginTop: 8 }}>
          That’s why our calculator exists: fast estimation, clear inputs, honest outputs. No
          promises—just numbers you can react to.
        </p>
      </section>

      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>Myths vs. facts</h3>
        <ul>
          <li><strong>Myth:</strong> “Any basin pays.” <strong>Fact:</strong> Without infiltration and access, ROI flops.</li>
          <li><strong>Myth:</strong> “More gadgets fix bad dirt.” <strong>Fact:</strong> Good grading and area beat gimmicks.</li>
          <li><strong>Myth:</strong> “Depth is king.” <strong>Fact:</strong> You usually win by spreading water wider, not deeper.</li>
        </ul>
      </section>

      <section style={{ maxWidth: 900, margin: "24px auto", textAlign: "center" }}>
        <p style={{ marginBottom: 12 }}>
          Don’t guess. Run your acres through the calculator and see if it pencils for your ground.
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
            fontWeight: 700,
          }}
        >
          Open the ROI Calculator
        </Link>
        <div style={{ marginTop: 10 }}>
          <small>
            Want the reasoning behind the numbers? Read the{" "}
            <Link to="/solution">Solution</Link> page.
          </small>
        </div>
      </section>
    </div>
  );
}

const thumb = {
  width: "100%",
  height: 160,
  objectFit: "cover",
  borderRadius: 8,
  boxShadow: "0 1px 6px rgba(0,0,0,0.08)",
};

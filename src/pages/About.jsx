import React from "react";

export default function About() {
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
            src="/images/cawains.jpg"
            alt="California Water Institute"
            style={{ width: "100%", height: "280px", objectFit: "contain" }}
          />
        </div>

        <h2 style={{ marginTop: 16 }}>About the California Water Institute (CWI)</h2>
        <p>
          The <strong>California Water Institute</strong> was founded to bridge the gap between
          farmers, engineers, policymakers, and researchers tackling California’s toughest water
          issues. Based at <strong>California State University, Fresno</strong>, CWI provides
          data-driven insights, applied research, and community outreach focused on
          groundwater recharge, surface-water management, and sustainable irrigation practices.
        </p>
      </section>

      
      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>What CWI actually does</h3>
        <ul>
          <li>
            <strong>Research:</strong> collaborates with university labs and agencies to quantify
            recharge potential, basin efficiency, and long-term water balance impacts.
          </li>
          <li>
            <strong>Education:</strong> runs field demos, short courses, and K-12 outreach so the
            next generation understands water science and sustainability.
          </li>
          <li>
            <strong>Technology & Data:</strong> develops tools like this ROI calculator to help
            decision-makers ground their choices in actual numbers instead of guesses.
          </li>
        </ul>
      </section>

      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>Why this project exists</h3>
        <p>
          Most growers want to do the right thing for their land and community, but they’re
          operating on razor-thin margins. Investing in recharge or new infrastructure sounds good
          until someone asks, “What’s the payback?” This project is about removing the guesswork
          and giving straightforward math so a farmer can look at their acres and decide if a basin,
          turnout, or retrofit is worth it.
        </p>
      </section>

      <section style={{ maxWidth: 900, margin: "24px auto" }}>
        <h3>How to Get involved</h3>
        <p>
          CWI partners with growers, water districts, and students across California. If you’re
          interested in volunteering, data collection, or pilot projects, reach out through our
          campus portal or stop by the CWI office at CSU Fresno.
        </p>
        <ul>
          <li>
            <strong>Website:</strong>{" "}
            <a href="https://www.californiawater.org/" target="_blank" rel="noreferrer">
            California Water
            </a>
          </li>
          <li>
            <strong>Address:</strong> 2910 E. Barstow Ave, M/S OF18, Fresno, CA 93740
          </li>
        </ul>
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

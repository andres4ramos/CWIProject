import React, { useState } from "react";

export default function Calculator() {
  const [form, setForm] = useState({
    acreage: "",
    soilType: "Loam",
    basinArea: "",
    waterDepth: "",
    infiltration: "",
    cost: "",
    waterPrice: "",
  });

  const [result, setResult] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleCalculate() {
    const a = Number(form.acreage) || 0;
    const b = Number(form.basinArea) || 0;
    const c = Number(form.waterDepth) || 0;
    const d = Number(form.infiltration) || 0;
    const e = Number(form.cost) || 0;
    const f = Number(form.waterPrice) || 0;

    const Result = (a * b * 2) + (c * 50) - (e / 100) + (d * f);
    setResult(Result.toFixed(2));
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <h2>Recharge Basin Input Form</h2>
      <p style={{ marginBottom: 20 }}>
        Fill out the fields below. This page only collects inputs and runs a random test
        calculation just for demonstration.
      </p>

      <div style={grid}>
        <Field label="Acreage (ac)">
          <input
            type="number"
            name="acreage"
            value={form.acreage}
            onChange={handleChange}
            placeholder="e.g. 25"
          />
        </Field>

        <Field label="Soil Type">
          <select name="soilType" value={form.soilType} onChange={handleChange}>
            <option value="Sandy">Sandy</option>
            <option value="Loam">Loam</option>
            <option value="Clay">Clay</option>
          </select>
        </Field>

        <Field label="Basin Area (ac)">
          <input
            type="number"
            name="basinArea"
            value={form.basinArea}
            onChange={handleChange}
            placeholder="e.g. 5"
          />
        </Field>

        <Field label="Water Depth (ft)">
          <input
            type="number"
            name="waterDepth"
            value={form.waterDepth}
            onChange={handleChange}
            placeholder="e.g. 1"
          />
        </Field>

        <Field label="Infiltration Rate (in/hr)">
          <input
            type="number"
            name="infiltration"
            value={form.infiltration}
            onChange={handleChange}
            placeholder="e.g. 0.5"
          />
        </Field>

        <Field label="System Cost ($)">
          <input
            type="number"
            name="cost"
            value={form.cost}
            onChange={handleChange}
            placeholder="e.g. 50000"
          />
        </Field>

        <Field label="Water Price ($/AF)">
          <input
            type="number"
            name="waterPrice"
            value={form.waterPrice}
            onChange={handleChange}
            placeholder="e.g. 150"
          />
        </Field>
      </div>

      <button
        onClick={handleCalculate}
        style={{
          marginTop: 20,
          padding: "10px 18px",
          backgroundColor: "#004aad",
          color: "white",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        Calculate
      </button>

      {result !== null && (
        <div
          style={{
            marginTop: 20,
            padding: 10,
            background: "#f4f4f4",
            borderRadius: 8,
            color: "#000",
          }}
        >
          <strong> ROI Result:</strong> {result}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: "block" }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {children}
    </label>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 16,
};

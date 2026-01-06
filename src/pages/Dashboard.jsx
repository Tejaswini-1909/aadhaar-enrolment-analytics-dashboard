import { useState } from "react";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import Filters from "../components/Filters";
import StateChart from "../components/StateChart";
import AgeChart from "../components/AgeChart";
import data from "../data/aadhaar_enrolment.json";
import Footer from "../components/Footer";


export default function Dashboard() {
  const [selectedState, setSelectedState] = useState("");

  const filteredData = selectedState
    ? data.filter(d => d.state === selectedState)
    : data;

  const totalEnrolments = filteredData.reduce(
    (sum, d) => sum + d.age_0_5 + d.age_5_17 + d.age_18_plus,
    0
  );

  const states = [...new Set(data.map(d => d.state))];

  return (
    <>
      <Navbar />

      <div   style={{
    maxWidth: "1200px",
    margin: "30px auto",
    padding: "20px"
  }}>
        <Filters states={states} setSelectedState={setSelectedState} />

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginBottom: "30px"
        }}>
          <StatCard title="Total Enrolments" value={totalEnrolments.toLocaleString()} />
          <StatCard title="States Covered" value={states.length} />
          <StatCard title="Age Groups" value="0–5 | 5–17 | 18+" />
        </div>

        <StateChart data={filteredData} />

        <div style={{ marginTop: "30px" }}>
          <AgeChart data={filteredData} />
        </div>
     <div
  style={{
    backgroundColor: "#FFFFFF",
    padding: "28px",
    borderRadius: "14px",
    marginTop: "35px",
    border: "1px solid #E5E7EB"
  }}
>
  <h3>Policy Recommendations</h3>
  <ul style={{ lineHeight: "1.9", color: "#1F3A5F" }}>
    <li>Strengthen early-age Aadhaar enrolment through healthcare integration.</li>
    <li>Deploy targeted outreach initiatives in low-growth regions.</li>
    <li>Adopt region-specific enrolment strategies for diverse states.</li>
    <li>Enable continuous monitoring using analytics dashboards.</li>
  </ul>
</div>
      </div>
      <Footer />

    </>
  );
}

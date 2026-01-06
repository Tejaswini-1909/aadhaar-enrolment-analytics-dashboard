import { Bar } from "react-chartjs-2";

export default function AgeChart({ data }) {

  const chartData = {
    labels: data.map(d => d.state),
    datasets: [
      { label: "0–5 Years", data: data.map(d => d.age_0_5),   backgroundColor: "rgba(71, 162, 243, 0.85)"},
      { label: "5–17 Years", data: data.map(d => d.age_5_17),  backgroundColor: "rgba(46, 126, 164, 0.85)" },
      { label: "18+ Years", data: data.map(d => d.age_18_plus),  backgroundColor: "rgba(18, 109, 154, 0.85)" }
    ]
  };

  return (
<div
  style={{
    backgroundColor: "#FFFFFF",
    padding: "25px",
    borderRadius: "14px",
    border: "1px solid #E5E7EB",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    transition: "transform 0.2s ease,box-shadow 0.2s ease"
  }}
  onMouseEnter={(e) =>
    (e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.12)")
  }
  onMouseLeave={(e) =>
    (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)")
  }
>

      <h3>Age-wise Aadhaar Enrolment</h3>
      <Bar data={chartData} />
    </div>
  );
}

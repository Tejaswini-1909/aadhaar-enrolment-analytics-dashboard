import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function StateChart({ data }) {

  const totals = data.map(
    d => d.age_0_5 + d.age_5_17 + d.age_18_plus
  );

  const chartData = {
    labels: data.map(d => d.state),
    datasets: [{
      label: "Total Aadhaar Enrolments",
      data: totals,
       backgroundColor: "rgba(34, 120, 177, 0.8)", // butter yellow
      borderColor: "#FFD966",
      borderWidth: 1
    }]
  };

  return (
   <div
  style={{
    backgroundColor: "#FFFFFF",
    padding: "25px",
    borderRadius: "14px",
    border: "1px solid #E5E7EB",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    transition: "box-shadow 0.2s ease"
  }}
  onMouseEnter={(e) =>
    (e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.12)")
  }
  onMouseLeave={(e) =>
    (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)")
  }
>

      <h3>State-wise Enrolment</h3>
      <Bar data={chartData} />
    </div>
  );
}

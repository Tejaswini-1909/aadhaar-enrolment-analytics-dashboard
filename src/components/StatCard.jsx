export default function StatCard({ title, value }) {
  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        padding: "22px",
        borderRadius: "14px",
        border: "1px solid  #E5E7EB",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.10)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.06)";
      }}
    >
      <h4 style={{ marginBottom: "10px", color: "#6B7280" }}>{title}</h4>
      <h2 style={{ margin: 0 }}>{value}</h2>
    </div>
  );
}

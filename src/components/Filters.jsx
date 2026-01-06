export default function Filters({ states, setSelectedState }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{ marginRight: "10px", fontWeight: "600" }}>
        Select State:
      </label>
      <select
        onChange={(e) => setSelectedState(e.target.value)}
        style={{
          padding: "8px 12px",
          borderRadius: "6px",
          border: "1px solid #FFD966",
          backgroundColor: "#FFFBEA"
        }}
      >
        <option value="">All States</option>
        {states.map((state, index) => (
          <option key={index} value={state}>
            {state}
          </option>
        ))}
      </select>
    </div>
  );
}

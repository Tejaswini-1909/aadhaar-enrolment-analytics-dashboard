export default function Navbar() {
  return (
    <div
      style={{
        width: "100%",
        background:
          "linear-gradient(90deg, #FFF1CC 0%, #F6E6B4 50%, #E6F2D9 100%)",
        padding: "14px 40px",
        boxSizing: "border-box",
        borderBottom: "1px solid #E5E7EB"
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px"
        }}
      >
        {/* Aadhaar Logo */}
        <img
          src="/aadhaar-logo.jpg"
          alt="Aadhaar Logo"
          style={{
            height: "42px",
            width: "auto"
          }}
        />

        {/* Title */}
        <div>
          <h2
            style={{
              margin: 0,
              color: "#1F3A5F",
              fontWeight: "600"
            }}
          >
            Aadhaar Enrolment Analytics Dashboard
          </h2>

          <p
            style={{
              margin: "4px 0 0",
              color: "#4B5563",
              fontSize: "14px"
            }}
          >
            Unique Identification Authority of India | UIDAI Open Data
          </p>
        </div>
      </div>
    </div>
  );
}

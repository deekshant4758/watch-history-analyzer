export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        background: "#0a0a0a",
        color: "#ededed",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "42rem",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "1rem",
          padding: "2rem",
          background: "rgba(255,255,255,0.04)",
        }}
      >
        <p style={{ fontSize: "0.875rem", opacity: 0.7, marginBottom: "0.75rem" }}>Trakt Analyzer API</p>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>Backend is running on port 5000.</h1>
        <p style={{ lineHeight: 1.6, opacity: 0.85 }}>
          This service handles uploads, result fetching, share cards, and platform metadata for the
          frontend app on port 3000.
        </p>
      </section>
    </main>
  );
}

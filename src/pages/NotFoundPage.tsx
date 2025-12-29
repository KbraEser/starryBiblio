import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "6rem", margin: 0, color: "#667eea" }}>404</h1>
      <h2 style={{ marginTop: "1rem" }}>Sayfa Bulunamadı</h2>
      <p style={{ color: "#666", marginTop: "1rem" }}>
        Aradığınız sayfa mevcut değil veya taşınmış olabilir.
      </p>
      <Link
        to="/"
        style={{
          marginTop: "2rem",
          padding: "0.75rem 2rem",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          textDecoration: "none",
          borderRadius: "6px",
          fontWeight: 600,
        }}
      >
        Ana Sayfaya Dön
      </Link>
    </div>
  );
};

export default NotFoundPage;


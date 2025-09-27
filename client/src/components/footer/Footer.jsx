function Footer() {
  const phoneNumber = "01010387272";
  const whatsappLink = `https://wa.me/20${phoneNumber}`;
  const telLink = `tel:+20${phoneNumber}`;

  return (
    <footer className="footer-fixed bg-white bg-opacity-75 border-top py-3 fixed-bottom">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center text-center text-md-start">
        <div className="mb-2 mb-md-0 d-flex align-items-center">
          <i className="fa-solid fa-pencil fs-4 text-primary me-2"></i>
          <span className="fw-bold" style={{ color: "#007bff" }}>
            Quick
          </span>
          <span className="fw-bold" style={{ color: "#ff6b00" }}>
            Note
          </span>
        </div>

        <div className="mb-2 mb-md-0 small text-dark fw-bold">
          Designed by <span className="text-primary">Abdallah Bakr</span>.
          &copy; {new Date().getFullYear()} All Rights Reserved.
        </div>

        <div className="d-flex gap-3 justify-content-center">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#25D366",
              fontSize: "32px",
              textDecoration: "none",
            }}
            aria-label="Chat on WhatsApp"
          >
            <i className="fa-brands fa-whatsapp"></i>
          </a>

          <a
            href={telLink}
            style={{ color: "#000", textDecoration: "none" }}
            aria-label="Call Phone"
          >
            <i className="fa-solid fa-phone" style={{ fontSize: "28px" }}></i>
          </a>

          <a
            href="https://github.com/Abdallah-m-Bakr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            style={{
              color: "#333",
              textDecoration: "none",
              fontSize: "32px",
            }}
          >
            <i className="fa-brands fa-github"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/abdallah-mohamed-690431381"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            style={{
              color: "#0A66C2",
              textDecoration: "none",
              fontSize: "32px",
            }}
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

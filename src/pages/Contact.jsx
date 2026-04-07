function Contact() {
  return (
    <div style={{
      padding: "30px",
      maxWidth: "500px",
      margin: "auto",
      background: "rgba(255,255,255,0.9)",
      borderRadius: "10px"
    }}>
      
      <h2 style={{ textAlign: "center" }}>📩 Contact Us</h2>

      <p style={{ textAlign: "center", color: "gray" }}>
        Have questions about our fresh fish or orders? Reach out to us anytime!
      </p>

      <input 
        type="text" 
        placeholder="Your Name"
        style={inputStyle}
      />

      <input 
        type="email" 
        placeholder="Your Email"
        style={inputStyle}
      />

      <input 
        type="text" 
        placeholder="Mobile Number"
        style={inputStyle}
      />

      <textarea 
        placeholder="Your Message"
        style={{ ...inputStyle, height: "100px" }}
      />

      <button style={buttonStyle}>
        Send Message
      </button>

      {/* Extra info */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <p>📍 Chennai, Tamil Nadu</p>
        <p>📞 +91 6383831743</p>
        <p>📧 fishstore@gmail.com</p>
      </div>

    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#0072ff",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold"
};

export default Contact;
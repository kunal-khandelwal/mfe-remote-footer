import React from "react";

const Footer = () => {
  return (
    <div
      style={{
        background: "#2d3436",
        color: "#fff",
        padding: "16px 24px",
        textAlign: "center",
        fontSize: "18px",
        bottom: 0,
        position: "fixed",
        width: "100%",
        // margin: "00px 0",
      }}
    >
      📦 Footer — loaded from <strong>Remote (port 3002)</strong>
    </div>
  );
};

export default Footer;

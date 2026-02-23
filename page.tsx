"use client";
import { useState, useEffect } from "react";

export default function RakshaOS() {
  const [screen, setScreen] = useState("login");
  const [userNumber, setUserNumber] = useState("");
  const [contacts, setContacts] = useState({
    parent: "",
    friend: "",
  });
  const [status, setStatus] = useState("SAFE");

  // 🛡️ PREVENT BACK NAVIGATION AFTER LOGIN
  useEffect(() => {
    const preventBack = () => {
      window.history.pushState(null, "", window.location.href);
    };
    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", preventBack);
    return () => window.removeEventListener("popstate", preventBack);
  }, [screen]);

  // 🚨 SOS FUNCTION
  const startSOS = () => {
    // 🚨 PLAY SIREN SOUND
    const siren = new Audio(
      "https://actions.google.com/sounds/v1/alarms/alarm_siren.ogg"
    );
    siren.loop = true;
    siren.play();

    setScreen("sos");
    setStatus("🚨 EMERGENCY ACTIVE");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        setStatus(`
🚨 SOS SENT

📍 Location:
${lat}, ${lng}

📞 Sent to:
Parent: ${contacts.parent}
Friend: ${contacts.friend}
        `);
      },
      () => setStatus("⚠️ Location permission denied")
    );
  };

  // 🛡️ SHAKE DETECTION
  useEffect(() => {
    let lastX = null;
    let lastY = null;
    let lastZ = null;
    const threshold = 15;

    const handleMotion = (e) => {
      const { x, y, z } = e.accelerationIncludingGravity || {};
      if (x == null) return;

      if (lastX !== null) {
        const delta =
          Math.abs(x - lastX) +
          Math.abs(y - lastY) +
          Math.abs(z - lastZ);

        if (delta > threshold) startSOS();
      }

      lastX = x;
      lastY = y;
      lastZ = z;
    };

    window.addEventListener("devicemotion", handleMotion);
    return () =>
      window.removeEventListener("devicemotion", handleMotion);
  }, [contacts]);

  return (
    <main style={mainStyle}>
      {/* 🌟 Center Watermark */}
      <h1
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "120px",
          opacity: 0.06,
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        RAKSHA OS
      </h1>

      {/* 📱 LOGIN — USER NUMBER */}
      {screen === "login" && (
        <>
          <h2>Login — Enter Your Phone Number</h2>

          <input
            placeholder="Your number"
            value={userNumber}
            onChange={(e) =>
              setUserNumber(e.target.value.replace(/\D/g, ""))
            }
            style={input}
          />

          <br />

          <button
            style={smallBtn}
            onClick={() => {
              if (userNumber.length !== 10) {
                alert("Enter valid 10-digit number");
                return;
              }
              setScreen("contacts");
            }}
          >
            Login ➜
          </button>
        </>
      )}

      {/* 👨‍👩‍👧 CONTACTS SCREEN */}
      {screen === "contacts" && (
        <>
          <h2>Add Emergency Contacts</h2>

          <input
            placeholder="Parent Number"
            value={contacts.parent}
            onChange={(e) =>
              setContacts({
                ...contacts,
                parent: e.target.value.replace(/\D/g, ""),
              })
            }
            style={input}
          />

          <input
            placeholder="Friend Number"
            value={contacts.friend}
            onChange={(e) =>
              setContacts({
                ...contacts,
                friend: e.target.value.replace(/\D/g, ""),
              })
            }
            style={input}
          />

          <br />

          <button
            style={smallBtn}
            onClick={() => {
              if (
                contacts.parent.length !== 10 ||
                contacts.friend.length !== 10
              ) {
                alert("Enter valid parent & friend numbers");
                return;
              }
              setScreen("dashboard");
            }}
          >
            Save & Continue ✅
          </button>
        </>
      )}

      {/* 🏠 DASHBOARD */}
      {screen === "dashboard" && (
        <>
          <h2>Status: {status}</h2>

          <button onClick={startSOS} style={sosBtn}>
            EMERGENCY SOS
          </button>

          <p>🔥 Shake phone to auto SOS</p>
        </>
      )}

      {/* 🚨 SOS */}
      {screen === "sos" && <h2>{status}</h2>}
    </main>
  );
}

// 🎨 STYLES
const mainStyle = {
  textAlign: "center",
  paddingTop: "80px",
  height: "100vh",
  color: "white",
  background:
    "linear-gradient(270deg,#000000,#8B0000,#000000,#ff0033)",
  backgroundSize: "800% 800%",
  fontFamily: "sans-serif",
  animation: "bgMove 15s ease infinite",
};

const sosBtn = {
  padding: 25,
  fontSize: 22,
  background: "red",
  color: "white",
  borderRadius: "50%",
  border: "none",
};

const smallBtn = {
  marginTop: 15,
  padding: 12,
  background: "#334155",
  color: "white",
  borderRadius: 10,
  border: "none",
};

const input = {
  marginTop: 10,
  padding: 10,
  borderRadius: 8,
  border: "none",
};

// 🌈 DYNAMIC BACKGROUND ANIMATION
const style = document.createElement("style");
style.innerHTML = `
@keyframes bgMove {
  0%{background-position:0% 50%}
  50%{background-position:100% 50%}
  100%{background-position:0% 50%}
}
`;
document.head.appendChild(style);
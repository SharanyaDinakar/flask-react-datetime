import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:5000/")
      .then(res => res.text())
      .then(data => setMessage(data))
      .catch(err => setMessage("Error connecting to backend"));
  }, []);

  return (
    <div style={{ padding: "40px", fontSize: "20px" }}>
      <h1>React ↔ Flask Connected</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;


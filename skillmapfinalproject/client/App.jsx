import React, { useState } from "react";
import { generateRoadmap } from "./roadmapService";

function App() {
  const [roadmap, setRoadmap] = useState("");

  const handleGenerate = async () => {
    const data = await generateRoadmap("Frontend Development");
    setRoadmap(data);
  };

  return (
    <div>
      <h1>AI Roadmap Generator</h1>
      <button onClick={handleGenerate}>Generate Roadmap</button>
      <pre>{roadmap}</pre>
    </div>
  );
}

export default App;

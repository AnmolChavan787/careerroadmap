const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    education,
    skills,
    career_interests: interests, // ✅ important fix
    goals,
  };

  console.log("🚀 Prompt:", payload);

  try {
    const res = await fetch("http://localhost:5000/manual_input", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    console.log("➡️ Response:", data);
    setRoadmap(data);
  } catch (err) {
    console.error("❌ Error:", err);
  }
};

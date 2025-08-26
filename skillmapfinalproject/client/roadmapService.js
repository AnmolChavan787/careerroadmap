// client/roadmapService.js

export async function generateRoadmap(payload) {
  try {
    const res = await fetch("http://localhost:8080/manual_input", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Error in generateRoadmap:", err);
    throw err;
  }
}

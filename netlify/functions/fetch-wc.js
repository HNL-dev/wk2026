exports.handler = async function(event) {
  const API_KEY = "4ff23883376e4f0ab8d4e0614cd4856f";
  const url = "https://api.football-data.org/v4/competitions/WC/matches";

  const headers = {
    "X-Auth-Token": API_KEY,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  try {
    const res = await fetch(url, { headers: { "X-Auth-Token": API_KEY } });
    const data = await res.json();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "s-maxage=300"
      },
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ error: err.message })
    };
  }
};
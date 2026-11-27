// Uses the global fetch available in the Node.js runtime (18+) on Netlify.
export const handler = async () => {
  try {
    const response = await fetch("https://dev.to/api/articles/me/published", {
      headers: {
        "api-key": process.env.VITE_DEV_TO_API_KEY,
      },
    });

    const data = await response.json();

    return {
      statusCode: 200,
      body: JSON.stringify(data),
    };
  } catch {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch articles" }),
    };
  }
};

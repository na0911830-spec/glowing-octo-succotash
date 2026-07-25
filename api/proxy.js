export default async function handler(req, res) {
  const url = new URL(req.url, "http://localhost");

  const response = await fetch(
    "https://bot.na0911830.workers.dev" + url.pathname.replace(/^\/api\/proxy/, "") + url.search,
    {
      method: req.method,
      headers: req.headers,
      body: ["GET", "HEAD"].includes(req.method) ? undefined : req,
      duplex: "half"
    }
  );

  res.status(response.status);

  response.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  res.send(buffer);
}

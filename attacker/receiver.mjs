import http from "node:http";

const PORT = 4000;

// 1x1 transparent GIF, so an image request looks normal to the page
const pixel = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const data = url.searchParams.get("data");
    const time = new Date().toLocaleTimeString();

    console.log(`\n\x1b[31m[${time}] received ${req.method} ${url.pathname}\x1b[0m`);
    if (data) console.log(data);

    res.writeHead(200, { "Content-Type": "image/gif" });
    res.end(pixel);
});

server.listen(PORT, () => {
    console.log(`Receiver listening on http://localhost:${PORT}`);
    console.log("Anything sent to /collect?data=... prints here.\n");
});
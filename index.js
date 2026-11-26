
const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    // Home route
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to my Notes Server!");
    }

    // Read notes from file
    else if (req.url === "/notes" && req.method === "GET") {

        fs.readFile("notes.txt", "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                return res.end("Error reading notes!");
            }

            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end(data);
        });

    }

    // Add a new note to the file
    else if (req.url === "/add-note" && req.method === "POST") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            fs.appendFile("notes.txt", "\n" + body, (err) => {

                if (err) {
                    res.writeHead(500, { "Content-Type": "text/plain" });
                    return res.end("Error saving note!");
                }

                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end("Note added successfully!");
            });

        });

    }

    // Handle unknown routes
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 - Page Not Found");
    }

});

// Starting the server
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

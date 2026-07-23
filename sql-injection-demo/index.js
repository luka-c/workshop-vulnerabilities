import express from "express";
import path from "path";
import { db } from "./db.js";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

// Templates setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
	res.render("index", { query: null, results: null, error: null });
});

app.post("/login", (req, res) => {
	const { username, password } = req.body;

	const query = `
        SELECT * 
        FROM users 
        WHERE username = '${username}' 
        AND password = '${password}'
    `;

	db.all(query, [], (error, rows) => {
		if (error) {
			return res.render("index", {
				query,
				results: null,
				error: error.message,
			});
		}

		res.render("index", { query, results: rows, error: null });
	});
});

// Start app
app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});

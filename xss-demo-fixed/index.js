import express from "express";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import { users, posts } from "./db.js";
import escapeHtml from "escape-html";

const app = express();
const PORT = 3000;

// Templates setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

// Cookies setup
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.get("/", (req, res) => {
	const currentUser = req.cookies.session;

	res.render("index", {
		user: currentUser,
		posts: posts,
	});
});

app.get("/login", (req, res) => {
	if (req.cookies.session) {
		return res.redirect("/");
	}

	res.render("login");
});

app.post("/auth", (req, res) => {
	const { username, password, action } = req.body;

	if (action === "signup") {
		if (users.has(username)) {
			return res.status(400).send("User already exists.");
		}

		users.set(username, password);
	} else if (action === "login") {
		if (users.get(username) !== password) {
			return res.status(400).send("Invalid credentials.");
		}
	}

	// FIX: Make cookies HTTP only
	res.cookie("session", username, { httpOnly: true });
	res.redirect("/");
});

app.post("/create-post", (req, res) => {
	const author = req.cookies.session;

	if (!author) {
		return res.status(401).send("Unauthorized");
	}

	// FIX: Sanitize input
	const safeContent = escapeHtml(req.body.content);

	posts.unshift({ author, content: safeContent });
	res.redirect("/");
});

app.get("/logout", (req, res) => {
	res.clearCookie("session");
	res.redirect("/");
});

// Start app
app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});

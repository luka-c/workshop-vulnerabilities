import sqlite3 from "sqlite3";

// Set up an in-memory SQLite database with dummy data
export const db = new sqlite3.Database(":memory:");

db.serialize(() => {
	db.run(
		"CREATE TABLE users (id INT, username TEXT, password TEXT, role TEXT)"
	);

	db.run("INSERT INTO users VALUES (1, 'admin', 'supersecret', 'admin')");
	db.run("INSERT INTO users VALUES (2, 'johndoe', 'password123', 'user')");
	db.run("INSERT INTO users VALUES (3, 'janedoe', 'unknown', 'user')");
	db.run("INSERT INTO users VALUES (4, 'garry', 'garry', 'user')");
});

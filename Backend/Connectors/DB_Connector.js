const mysql = require("mysql2");

const requiredVariables = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME"];
const missingVariables = requiredVariables.filter((name) => !process.env[name]);

if (missingVariables.length > 0) {
    throw new Error(
        `Missing database configuration: ${missingVariables.join(", ")}. ` +
        "Create a local .env file using .env.example."
    );
}

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

connection.connect((error) => {
    if (error) {
        console.error("Unable to connect to the configured MySQL database:", error.message);
        process.exit(1);
        return;
    }

    console.log("Connected to MySQL database.");
});

module.exports = connection;

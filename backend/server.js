require("dotenv").config();

const app = require("./app");
const db = require("./config/database");

const PORT = Number(process.env.PORT) || 5000;


/*
 * Test the MySQL database connection
 * before starting the backend server.
 */
const startServer = async () => {
    try {
        const connection = await db.getConnection();

        console.log("Database connection successful.");

        connection.release();

        app.listen(PORT, () => {
            console.log(`ScholarBridge backend running on port ${PORT}.`);
            console.log(`Server URL: http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed.");
        console.error("Full database error:", error);

        process.exit(1);
    }
};

startServer();
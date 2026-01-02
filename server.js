const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

/**
 * Allow ALL origins (open CORS)
 */
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Serve static files
app.use("/cw-script", express.static(path.join(__dirname, "dist")));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log("Chat Widget running on port " + PORT);
});

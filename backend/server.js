require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { swaggerUi, swaggerFile } = require("./swagger/swagger");
const userRoutes = require("./routes/user-route");

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: [
      "https://todolist-red-zeta-98.vercel.app",
      "http://localhost:3000",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use("/user", userRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`서버 정상 작동 중 ${PORT}`);
});

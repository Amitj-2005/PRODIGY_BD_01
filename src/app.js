const express = require("express");
const app = express();

app.use(express.json());

// IMPORT ROUTES (THIS WAS THE BUG)
const userRoutes = require("./routes/user");

// USE ROUTES
app.use("/users", userRoutes);

// START SERVER
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

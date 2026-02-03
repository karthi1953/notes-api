const express = require("express");
const crypto = require("crypto");
const notesRoutes = require("./routes/routes.js");

const app = express();
app.use(express.json());

app.use("/notes", notesRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

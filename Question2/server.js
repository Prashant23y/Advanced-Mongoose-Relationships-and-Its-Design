const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoutes = require("./routes/user.routes");
const bookRoutes = require("./routes/book.routes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/book_rental_system")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/users", userRoutes);
app.use("/books", bookRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));

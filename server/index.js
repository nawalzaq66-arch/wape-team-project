
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const MongoStore = require("connect-mongo");

require("dotenv").config();

const app = express();

// 1. Trust proxy in production (Render)
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

// 2. Middleware
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json());

// 3. Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    collectionName: "sessions",
    autoRemove: "disabled"
  }),

  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 1000 * 60 * 60 * 24
  }
}));

// 4. Import Routes
const authRoutes = require("./routes/auth");
const bookRoutes = require("./routes/books");


// 5. Register Routes
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

// 6. Test Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "MIDAD API is running!"
  });
});

// 7. Database Connection and Server Startup
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });

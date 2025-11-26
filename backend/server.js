// server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

// routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const cmsRoutes = require("./routes/cmsRoutes");
const aboutStoryRoutes = require("./routes/aboutStoryRoutes");


const app = express();
app.use(cors());
app.use(express.json());

// static folder for uploads (if you want to serve images)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// use routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/cms", cmsRoutes);
app.use("/api/hero", require("./routes/heroRoutes"));
app.use("/api/slider", require("./routes/sliderRoutes"));
app.use("/api/story", require("./routes/storyRoutes"));
app.use("/api/product-section", require("./routes/productSectionRoutes"));
app.use("/api/certificate-section", require("./routes/certificateSectionRoutes"));
app.use("/api/testimonial-section", require("./routes/testimonialRoutes"));
app.use("/api/benefits-section", require("./routes/benefitsSectionRoutes"));
app.use("/api/highlight-section", require("./routes/highlightRoutes"));
app.use("/api/contact-messages", require("./routes/contactMessageRoutes"));
app.use("/api/contact-info", require("./routes/contactInfoRoutes"));
app.use("/api/vision-values", require("./routes/visionValuesRoutes"));



// register API routes
app.use("/uploads", express.static("uploads"));   // ⭐ serve all uploads
app.use("/api/upload", require("./routes/uploadRoutes")); // ⭐ universal upload route
app.use("/api/about-story", require("./routes/aboutStoryRoutes"));





// basic health
app.get("/", (req, res) => res.send("Backend running"));

// connect db + start server
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log("Server running on port", PORT));
  })
  .catch((err) => {
    console.error("DB connection error:", err.message);
  });

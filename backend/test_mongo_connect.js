const mongoose = require("mongoose");
require("dotenv").config();

console.log("Attempting to connect to:", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
   .then(() => {
      console.log("MongoDB Connected Successfully");
      process.exit(0);
   })
   .catch(err => {
      console.log("Mongo Error:", err);
      process.exit(1);
   });

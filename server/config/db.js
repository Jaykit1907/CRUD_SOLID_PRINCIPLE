const mongoose = require("mongoose");

// console.log(process.env.MONGO_URL);
// console.log("connecting to mongodb");

mongoose.connect("mongodb://127.0.0.1:27017/FEAT_SYSTEMS")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch(err => {
        console.log("error" + err);
    });
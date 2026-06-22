const mongoose = require("mongoose");

const ApiSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    title: {
        type: String
    },
    phone: {
        type: String
    },
    details: {
        type: String
    }
});

const Apidetail = mongoose.model("Apidetail", ApiSchema);

module.exports = Apidetail;
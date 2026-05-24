const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({
    title: String,
    description: String,
    budget: Number,
    businessId: String,
    status: {
        type: String,
        default: "Open",
    },
});

module.exports = mongoose.model("Campaign", campaignSchema);
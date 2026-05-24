const Campaign = require("../models/Campaign");

exports.createCampaign = async (req, res) => {
    try {
        const campaign = await Campaign.create(req.body);
        res.json(campaign);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getCampaigns = async (req, res) => {
    try {
        const campaigns = await Campaign.find();
        res.json(campaigns);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
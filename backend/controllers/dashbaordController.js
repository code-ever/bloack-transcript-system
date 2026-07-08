const Transcript = require("../models/transcriptModel");

exports.getDashboardStats = async (req, res) => {
    try {

        const totalTranscripts = await Transcript.countAll();
        const totalVerified = await Transcript.countVerified();

        res.json({
            success: true,
            data: {
                totalTranscripts,
                totalVerified
            }
        });

    } catch (err) {

        console.error("Dashboard Error:", err);

        res.status(500).json({
            success: false,
            message: err.message,
            error: err
        });

    }
};
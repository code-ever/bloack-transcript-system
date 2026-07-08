const crypto = require("crypto");
const fs = require("fs");

const blockchain = require("../blockchain/blockchainService");

exports.verifyTranscript = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a transcript PDF."
            });
        }

        // Read uploaded PDF
        const fileBuffer = fs.readFileSync(req.file.path);

        // Generate SHA-256 hash
        const hash = crypto
            .createHash("sha256")
            .update(fileBuffer)
            .digest("hex");

        // Verify on blockchain
        const verified = await blockchain.verifyHash(hash);

        res.json({
            success: true,
            verified,
            hash
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
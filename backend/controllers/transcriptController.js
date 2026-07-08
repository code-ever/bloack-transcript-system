const crypto = require( "crypto" );
const fs = require( "fs" );

const Transcript = require( "../models/transcriptModel" );
const blockchain = require( "../blockchain/blockchainService" );

exports.uploadTranscript = async ( req, res ) => {
    try {

        if ( !req.file ) {
            return res.status( 400 ).json( {
                success: false,
                message: "Please upload a PDF file."
            } );
        }

        // Read uploaded PDF
        const fileBuffer = fs.readFileSync( req.file.path );

        // Generate SHA-256 hash
        const hash = crypto
            .createHash( "sha256" )
            .update( fileBuffer )
            .digest( "hex" );

        // Store hash on blockchain
        const txHash = await blockchain.storeHash( hash );

        const {
            student_name,
            matric_number,
            department,
            level,
            cgpa,
        } = req.body;

        // Save transcript in MySQL
        await Transcript.create( {
            student_name,
            matric_number,
            department,
            level,
            cgpa,
            transcript_file: req.file.filename,
            transcript_hash: hash,
            blockchain_tx: txHash,
            uploaded_by: req.user.id,
        } );

        res.status( 201 ).json( {
            success: true,
            message: "Transcript uploaded successfully.",
            hash,
            blockchainTransaction: txHash,
            file: req.file.filename,
        } );

    } catch ( error ) {

        console.error( error );

        res.status( 500 ).json( {
            success: false,
            message: error.message,
        } );

    }
};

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

        // Check blockchain
        const verified = await blockchain.verifyHash(hash);

        // Get transcript details from MySQL
        const transcript = await Transcript.findByHash(hash);

        res.json({
            success: true,
            verified,
            hash,
            network: "Ethereum Sepolia",
            transactionHash: transcript
                ? transcript.blockchain_tx
                : null,
            student: transcript
                ? transcript.student_name
                : null,
            matricNumber: transcript
                ? transcript.matric_number
                : null,
            department: transcript
                ? transcript.department
                : null,
            level: transcript
                ? transcript.level
                : null,
            cgpa: transcript
                ? transcript.cgpa
                : null,
            verifiedAt: new Date()
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.getAllTranscripts = async (req, res) => {
    try {

        const transcripts = await Transcript.getAll();

        res.json({
            success: true,
            transcripts
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};
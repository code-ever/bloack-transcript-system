const multer = require( "multer" );
const path = require( "path" );
const fs = require( "fs" );

const uploadPath = path.join( __dirname, "../uploads/transcripts" );

// Create folder if it doesn't exist
if ( !fs.existsSync( uploadPath ) ) {
    fs.mkdirSync( uploadPath, { recursive: true } );
}

const storage = multer.diskStorage( {
    destination: ( req, file, cb ) => {
        cb( null, uploadPath );
    },

    filename: ( req, file, cb ) => {
        cb(
            null,
            Date.now() + "-" + Math.round( Math.random() * 1e9 ) + ".pdf"
        );
    },
} );

const fileFilter = ( req, file, cb ) => {
    if ( file.mimetype === "application/pdf" ) {
        cb( null, true );
    } else {
        cb( new Error( "Only PDF files are allowed." ), false );
    }
};

const upload = multer( {
    storage,
    fileFilter,
} );

module.exports = upload;
const db = require("../config/db");

const Verification = {

    async create(data) {

        const sql = `
        INSERT INTO verifications
        (
            transcript_id,
            verifier_name,
            verifier_email,
            blockchain_hash,
            status
        )
        VALUES(?,?,?,?,?)
        `;

        const [result] = await db.query(sql, [

            data.transcript_id,

            data.verifier_name,

            data.verifier_email,

            data.blockchain_hash,

            data.status

        ]);

        return result;

    },

    async findByTranscriptId(id) {

        const [rows] = await db.query(

            "SELECT * FROM verifications WHERE transcript_id = ?",

            [id]

        );

        return rows;

    }

};

module.exports = Verification;
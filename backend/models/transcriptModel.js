const db = require("../config/db");

const Transcript = {

    async create(data) {

        const sql = `
        INSERT INTO transcripts
        (
            student_name,
            matric_number,
            department,
            level,
            cgpa,
            transcript_file,
            transcript_hash,
            blockchain_tx,
            uploaded_by
        )
        VALUES(?,?,?,?,?,?,?,?,?)
        `;

        const [result] = await db.query(sql, [
            data.student_name,
            data.matric_number,
            data.department,
            data.level,
            data.cgpa,
            data.transcript_file,
            data.transcript_hash,
            data.blockchain_tx,
            data.uploaded_by,
        ]);

        return result;
    },

    async findByHash(hash) {

        const [rows] = await db.query(
            "SELECT * FROM transcripts WHERE transcript_hash = ?",
            [hash]
        );

        return rows[0];
    }

};

// Count all transcripts
Transcript.countAll = async () => {

    const [rows] = await db.query(
        "SELECT COUNT(*) AS total FROM transcripts"
    );

    return rows[0].total;
};

// Count verified transcripts
Transcript.countVerified = async () => {

    const [rows] = await db.query(
        "SELECT COUNT(*) AS total FROM transcripts WHERE blockchain_tx IS NOT NULL"
    );

    return rows[0].total;
};

Transcript.getAll = async () => {

    const [rows] = await db.query(`
        SELECT *
        FROM transcripts
        ORDER BY id DESC
    `);

    return rows;

};

module.exports = Transcript;
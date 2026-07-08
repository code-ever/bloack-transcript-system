const db = require("../config/db");

const User = {

    // Create User
    async create(user) {

        const sql = `
            INSERT INTO users
            (
                full_name,
                email,
                password,
                role
            )
            VALUES (?,?,?,?)
        `;

        const [result] = await db.query(sql, [

            user.full_name,

            user.email,

            user.password,

            user.role

        ]);

        return result;
    },

    // Find User by Email
    async findByEmail(email) {

        const sql = `
            SELECT *
            FROM users
            WHERE email = ?
        `;

        const [rows] = await db.query(sql, [email]);

        return rows[0];
    },

    // Find User by ID
    async findById(id) {

        const sql = `
            SELECT
                id,
                full_name,
                email,
                role,
                created_at
            FROM users
            WHERE id = ?
        `;

        const [rows] = await db.query(sql, [id]);

        return rows[0];
    },

    // Get All Users
    async findAll() {

        const sql = `
            SELECT
                id,
                full_name,
                email,
                role,
                created_at
            FROM users
            ORDER BY id DESC
        `;

        const [rows] = await db.query(sql);

        return rows;
    },

    // Delete User
    async delete(id) {

        const sql = `
            DELETE FROM users
            WHERE id = ?
        `;

        const [result] = await db.query(sql, [id]);

        return result;
    }

};

module.exports = User;
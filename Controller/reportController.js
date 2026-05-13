const con = require('../config/config');

exports.report = async (req,res) => {
    try {
        const [rows] = await con.execute('SELECT users.names, users.email,candidates.names,candidates.position_name,votes.created_at FROM votes INNER JOIN users ON users.id = votes.user_id INNER JOIN candidates ON candidates.id = votes.candidate_id');
        res.status(200).json(rows);
    } catch (error) {
        return res.status(500).json({error: error.message});
    }
};
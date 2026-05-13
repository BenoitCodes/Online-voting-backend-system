const con = require('../config/config');

exports.dashboard = async (req,res) => {
    try {
        const [total_user] = await con.execute('SELECT COUNT(*) AS total_users FROM users');
        const [total_candidate] = await con.execute('SELECT COUNT(*) AS total_candidate FROM candidates');
        const [total_vote] = await con.execute('SELECT COUNT(*) AS total_vote FROM votes');

        return res.status(200).json({
            total_candidate:total_candidate[0].total_candidate,
            total_user:total_user[0].total_users,
            total_vote:total_vote[0].total_vote
        });
    } catch (error) {
       return res.status(500).json({error: error.message}); 
    }
};
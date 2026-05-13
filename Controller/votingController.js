const con = require('../config/config');

exports.voting = async (req,res) => {
    try {
        
        const user_Id = req.session.user.id;
        const {candidate_id} = req.body;

        const [exist_user] = await con.execute('SELECT * FROM `users` WHERE id=?',[user_Id]);
        if (exist_user.length === 0) {
            return res.status(404).json({message:"User not found"});
        }

        const user = exist_user[0];

        const[exist_candidate] = await con.execute('SELECT * FROM `candidates` WHERE id=?',[candidate_id]);
        if (exist_candidate.length === 0) {
            return res.json(404).json({message:"Candidate not found"});
        }

        if (user.voted === 1) {
            return res.status(400).json({message:"You have already voted"});
        }

        await con.execute('INSERT INTO `votes`(`user_id`, `candidate_id`) VALUES (?,?)',[user_Id,candidate_id]);
        await con.execute('UPDATE `users` SET `voted`=1 WHERE id=?',[user_Id]);

        res.status(200).json({message:"Vote submitted successful ✅"});
    } catch (error) {
         return res.status(500).json({error: error.message});
    }
}
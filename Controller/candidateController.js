const con = require('../config/config');

exports.regCanditate = async (req,res) => {
    try {
        const {names,position_name} = req.body;
        if (!names || !position_name) {
            return res.status(400).json({message:"All field are required"});
        }
        await con.execute('INSERT INTO `candidates`(`names`, `position_name`) VALUES (?,?)',[names,position_name]);
        res.status(201).json({message:"Candidate registed successful✅"});
    } catch (error) {
         return res.status(400).json({error:error.message});
    }
};

exports.getCandidate = async (req,res) => {
    try {
        const [rows] = await con.execute('SELECT * FROM `candidates`');
        if (rows.length === 0) {
            return res.status(404).json({message:"No candidate registed"});
        }
        res.status(200).json(rows);
    } catch (error) {
         return res.status(500).json({error:error.message});
    }
};

exports.getCandidateById = async (req,res) => {
    try {
        const{id} = req.params;
        const [rows] = await con.execute('SELECT * FROM `candidates` WHERE id=?',[id]);
          if (rows.length === 0) {
            return res.status(404).json({message:"No candidate registed"});
        }
        res.status(200).json(rows[0]);
    } catch (error) {
        return res.status(500).json({error:error.message});
    }
};

exports.deleteCandidate = async (req,res) => {
    try {
        const{id} = req.params;
        const [rows] = await con.execute('DELETE FROM `candidates` WHERE id=?',[id]);
          if (rows.affectedRows=== 0) {
            return res.status(404).json({message:"No candidate registed"});
        }
        res.status(200).json({message:"Candidate removed successful ✅"});
    } catch (error) {
        return res.status(500).json({error:error.message});
    }
};

exports.updateCandidate = async (req,res) => {
    try {
        const {names,position_name} = req.body;
        const{id} = req.params;
        const [rows] = await con.execute('UPDATE `candidates` SET `names`=?,`position_name`=? WHERE id=?',[names,position_name,id]);
          if (rows.affectedRows=== 0) {
            return res.status(404).json({message:"No candidate registed"});
        }
        res.status(200).json({message:"Candidate updated successful ✅"});
    } catch (error) {
         return res.status(500).json({error:error.message});
    }
};
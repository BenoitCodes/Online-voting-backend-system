const con = require('../config/config');
const bcrypt = require('bcrypt');


exports.signup = async (req,res) => {
    try {
    const{names,email,password} = req.body;
    if(!names || !email || !password)
      {
    return res.status(400).json({
        message:'All fields are required'
    });
         }
    const [exist_user] = await con.execute('SELECT * FROM `users` WHERE email=?',[email]);
    if (exit_user.length >0) {
        return res.status(401).json({message:"Email arleady taken"});
    }
    const hashedPassword = await bcrypt.hash(password,10);
    await con.execute('INSERT INTO `users`(`names`, `email`, `password`) VALUES (?,?,?)',[names,email,hashedPassword]);
    res.status(201).json({message:"Account created successful✅"});
    } catch (error) {
    return res.status(400).json({error:error.message});
    }
};

exports.login = async (req,res) => {
    try {
        const {email,password} = req.body;
        const [email_match] = await con.execute('SELECT * FROM `users` WHERE email=?',[email]);
        if (email_match.length ===0) {
            return res.status(400).json({message:'Incorrect email or password'});
        }
        const user = email_match[0];
        const isMatch = await bcrypt.compare(password,user.password);

        if (!isMatch) {
              return res.status(400).json({message:'Incorrect email or password'});
        }
        req.session.user = {
            id: user.id,
            names: user.names,
            email: user.email
        }
        return res.status(200).json({message:"Login successful✅", user:req.session.user})
    } catch (error) {
        return res.status(500).json({error:error.message});
    }
};

exports.logout = async (req,res) => {
    try {
       req.session.destroy((error)=>{
        if (error) {
            return res.status(500).json({message:"Logout Failed"});
        }
        res.clearCookie('connect.sid');

        return res.status(200).json({message:"Logout successful ✅"})
       }); 
    } catch (error) {
        return res.status(500).json({error:error.message});
    }
};
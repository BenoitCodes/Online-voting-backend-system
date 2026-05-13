const mysql = require('mysql2/promise');
require('dotenv').config();

const con = mysql.createPool({
    host:process.env.db_host,
    user:process.env.db_user,
    password:process.env.db_pass,
    database:process.env.db_name
});

module.exports = con;
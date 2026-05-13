const express = require('express');
const app = express();
require('dotenv').config();
const session = require('express-session');
const userRoute = require('./Routes/userRoute');
const candidateRoute = require('./Routes/candidateRoute');
const voteRoute = require('./Routes/voteRoute');
const dashboardRoute = require('./Routes/dashboardRoute');
const report = require('./Routes/reportRoute');

app.use(express.json());
app.use(session({
    secret:"QWERTY12345@*&%",
    resave:false,
    saveUninitialized:false,
    cookie:{secure:false, maxAge: 1000 * 60 * 60 * 24}
}));

app.use('/api/users',userRoute);
app.use('/api/candidate',candidateRoute);
app.use('/api/vote',voteRoute);
app.use('/api/dashboard',dashboardRoute);
app.use('/api/report',report);

const port = process.env.PORT;
app.listen(port,()=>{
    console.log(`App is running on port ${port}`);
});
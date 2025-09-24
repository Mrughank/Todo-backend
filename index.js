const express = require ('express');

const cors = require("cors");

const app = express();


app.use(cors());

app.use(express.json());

require('dotenv').config();
    
require('./dbconnected');

const TodoRouter = require('./Routes/router');

app.use('/Todos',TodoRouter);

app.listen(process.env.PORT,()=>{
console.log(process.env.PORT,'Server Sart')
});


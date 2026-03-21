const express = require('express');

const router = express.Router();

let {Todopost,Todoget,Todoupdate,Tododelete}=require('../Controller/controller');

router.post('/Todopost',Todopost);

router.get('/Todoget',Todoget);

router.put('/Todoupdate',Todoupdate);

router.delete('/Tododelete',Tododelete)
    





module.exports=router
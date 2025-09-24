const mongoose = require('mongoose');

mongoose.connect(process.env.DBUrl).then((data)=>{
    console.log('DB conected')
}).catch(err=>{
    console.log('DB not connected')
});
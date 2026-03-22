const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true}
});

module.exports = mongoose.model('Library_LogIn_Detail',LogSchema);
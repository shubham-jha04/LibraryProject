const mongoose = require('mongoose');

const borrowedBookSchema = new mongoose.Schema({
    title:{type:String,required:true},
    author:{type:String,required:true},
    borrowedDate:{type:Date,required:true},
    submissionDate:{type:Date,required:true},
});

const userSchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    borrowedBooks:{
        type:[borrowedBookSchema],
        default:[]
    }
});

module.exports = mongoose.model("Library_History_Detail",userSchema);
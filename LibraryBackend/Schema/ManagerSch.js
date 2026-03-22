const mongoose = require('mongoose');

const ManagerUser = new mongoose.Schema({
    managerName:{type:String},
    managerEmail:{type:String,unique:true,required:true},
    managerPassword:{type:String,required:true}
})

module.exports = mongoose.model('Library_Manager_Detail',ManagerUser)
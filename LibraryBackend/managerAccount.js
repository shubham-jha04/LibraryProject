const mongoose = require('mongoose');

const Manager = require('./Schema/ManagerSch')

async function accountManage(){
    try{
        await mongoose.connect("mongodb://localhost:27017/LibraryManagement",{useNewUrlParser:true,useUnifiedTopology:true})
        console.log("Connected to MongoDB");
        const manager1 = new Manager({
            managerName:"Shubham",
            managerEmail:"shubhamjha.sj04@gmail.com",
            managerPassword:"1234"
        })
        const manager2 = new Manager({
            managerName:"Minakshi",
            managerEmail:"minakshi@gmail.com",
            managerPassword:"4321"
        })
        await Manager.insertMany([manager1,manager2])
        console.log("Managers inserted successfully!");
    }catch(error){
        console.error("Error:",error.message)
    }finally{
        mongoose.connection.close();
    }
}
accountManage();
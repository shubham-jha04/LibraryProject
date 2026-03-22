const mongoose = require('mongoose');
const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

const User = require('./Schema/LogSch')
const Manager = require('./Schema/ManagerSch')
const Member = require('./Schema/borrowedBookSchema')
async function main() {
    try{
        await mongoose.connect("mongodb://localhost:27017/LibraryManagement",{useNewUrlParser:true,useUnifiedTopology:true});
        console.log("Connected to MongoDB");

        app.post('/',async (req,res)=>{
            const{email,password} = req.body;
            try{
                const existingUser = await User.findOne({email})
                if(existingUser){
                    return res.status(400).json({message:"User Already Exists"})
                }
                const newUser = new User({email,password});
                await newUser.save();
                res.status(201).json({message:"Account Created"});
            }catch(error){
                res.status(500).json({message:"Server Error"})
            }
        })
        app.post('/LogIn',async (req,res)=>{
            const{email,password} = req.body;
            try{
                const user = await User.findOne({email});
                if(!user || user.password !== password){
                    return res.status(401).json({message:"Invalid Email or Password"})
                }
                res.json({
                    message:"Login Successfully",
                    user:{email:user.email}
                });
            }catch(error){
                res.status(500).json({message:"Server error"})
            }
        })

        app.post('/manageAccount',async(req,res)=>{
            const{managerName,managerEmail,managerPassword} = req.body;
            try{
                const managerUser = await Manager.findOne({managerEmail});
                if(!managerUser || managerUser.managerPassword !== managerPassword){
                    return res.status(401).json({message:"Invalid Manager Email or Password"})
                }
                res.json({
                    message:"Manager Account",
                    managerUser:{managerName,managerEmail}
                })
            }catch(err){
                res.status(500).json({message:"Server Error"})
            }
        })

        app.post('/borrow/return/borrow',async (req,res)=>{
            const{email,reading} = req.body;
            try{
                let member = await Member.findOne({email});
                if(!member){
                    member = new Member({
                        name:email.split("@")[0],
                        email,
                        borrowedBooks:[reading]
                    });
                }else{
                    member.borrowedBooks.push(reading);
                }
                await member.save();
                res.json({
                    message:"Book borrowed successfully",
                    member
                });
            }catch(err){
                console.error(err);
                res.status(500).json({message:"Server Error"});
            }
        });

        app.get('/borrow/return/borrow', async (req, res) => {
            try {
                const { email } = req.query;
                const member = await Member.findOne({ email });
                if (!member) {
                return res.json({ borrowedBooks: [] });
                }
                res.json({ borrowedBooks: member.borrowedBooks });
            } catch (err) {
                console.error(err);
                res.status(500).json({ message: "Server Error" });
            }
        });
    }catch(error){
        console.error('Error:',error.message)
    }
}
app.listen(5999,()=>{
    console.log('Server is running on port 5999')
})
main();
import express from 'express';
import bcrypt from'bcrypt';
import cors from 'cors';
import db from './controllers/db.js';

import HandleRegister from './controllers/register.js';
import HandleSignin from './controllers/signin.js';
import HandleProfile from './controllers/profile.js';
import HandleRank from './controllers/rank.js';

const app=express();
app.use(cors());
app.use(express.json());

//The terminal: shows all the data
db.select('*').from('users').then(data=>{console.log(data)});

//Working
app.get("/",(req,res)=>{
    // res.json(database)
    res.json('Success')
})

//Sign In
app.post("/signin", HandleSignin(bcrypt,db))

//Register
app.post("/register", HandleRegister(bcrypt,db))

// this is false, since it will be excuted immediatly, before we having req...
//app.post("/register", HandleRegister(req,res,bcrypt,db))
 
//Profile ID
app.get("/profile/:id",HandleProfile(db))

//Image Rank
app.put("/image",HandleRank(db))


//listen Port
const PORT= process.env.PORT || 3000;
apps.listen(PORT,()=>{
console.log(`Server4 is listining on port ${PORT}`)
})

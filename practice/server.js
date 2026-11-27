// import http from "http";

// const server = http.createServer((req,res)=>{
//     // console.log("header", req.headers);
//     // console.log("method", req.method);
//     // console.log("url", req.url);
//     const user={
//         name:"sara",
//         age:30
//     }
//     res.setHeader("Content-Type", "application/JSON");
//     res.end(JSON.stringify(user))
// });
// server.listen(3001,()=>{
//     console.log("server is runing")
// })

import express from "express";

const app= express();

//Sending Static Files
app.use(express.static("public"));
//Middleware
app.use((req,res,next)=>{
    console.log("Middleware is running!");
    next();
});

//Post Request, urlencoded & json
app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.post("/about/:id",(req,res)=>{
    console.log(req.params);
    res.send("The order is complited")
});

//Get Request
app.get("/about",(req,res)=>{
    // const user={
    //   name:"sara",
    //   age:30
    // }
    // res.send(user)
    res.send("This is the About Page")
});


app.listen(3001,()=>{
    console.log("The server is runnig on port 3001")
});


//file system
import fs, { Utf8Stream } from 'fs';

//Read
fs.readFile("./gege.txt", "utf8", (err,data)=>{
 if (err){
    console.log(err);
    return;
 }
 console.log(data)
})

//Append
fs.appendFileSync("./gege.txt", " again new appending to my fs file",err=>{
    if (err){
        console.log(err);
        return;
    }
})


//Write & Create file
fs.writeFile("./taa.txt", "new file here im taa.txt welcom to my file", err=>{
    if(err){
        console.log(err);
        return;
    }
})

//Delete a file
fs.unlink("taa.txt",err=>{
    if(err){
        console.log(err);
    }
})
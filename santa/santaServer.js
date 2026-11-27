import fs from 'fs';

fs.readFile("./santa.txt",'utf8', (err,data)=>{
    console.time("santa")
    if(err){
        console.log(err);
        return;
    }

    let up=0;
    let down=0;

    data.split("").forEach((s)=>{
    if(s==="("){
        down=down+1;
    }else if(s===")"){
        up=up +1;
    }
    })
    console.log(up-down)
    console.timeEnd("santa")
})
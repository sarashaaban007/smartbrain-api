// import bcrypt from'bcrypt';
// import db from './db.js';
 
const HandleRegister=(bcrypt,db)=>(async (req,res)=>{
 
    const {email, name, password}=req.body
    
    if(!email || !name || !password){
        return res.status(400).json("Incorrect from submition")
    };

    const hash= await bcrypt.hash(password, 10);

    const user=await db.transaction(async trx=>{

        const [login]= await trx('login')
        .insert({hash,email})
        .returning('email')  
        const [user]= await trx('users')
            .insert({
                name,
                email: login.email,
                joined:new Date()
            })
        .returning('*');
        return user;
    })

    res.json(user)

})

export default HandleRegister;
 // database.users.push( 
  //   {id:"198",
  //     name:name,
  //     email:email,
  //     password:hashedPassword,
  //     entries:0,
  //     joined: new Date()
  //   });

 // res.json(database.users[database.users.length-1]);

const HandleSignin=((bcrypt,db)=>(req,res)=>{
  const {email,password}= req.body;
  if(!email || !password){
    return res.status(400).json("Incorrect from submition")
  };
  db('login')
  .select('*')
  .where({email})
  .then(pass=>{
    const isValid = bcrypt.compareSync(password, pass[0].hash);
    if(isValid){
      return db('users')
      .select('*')
      .where({email})
      .then(user=>{ res.json(user[0]) })
      .catch(err=>res.status(400).json("Unable to catch the user"))
    }else{
      res.status(400).json('Wrong Credintials')
    }
  })
  .catch(err=>res.status(400).json('Wrong Credintials'))
})
export default HandleSignin;
//const database={
//     users:[
//         {id:"123",
//         name:"sara",
//         email:"sara@gmail.com",
//         password:"dsa",
//         entries:0,
//         joined: new Date()
//         },
//         {id:"198",
//         name:"mhmd",
//         email:"mhmd@gmail.com",
//         password:"jaws",
//         entries:0,
//         joined: new Date()
//         },
//     ]
// };
  // const user = database.users.find(user=>{
  //   return user.email===req.body.email;
  // });

  // if(!user){
  // return res.json("User not found");
  // }

  // const isMatch = await bcrypt.compare(req.body.password, user.password);

  // if (isMatch){
  //   return res.json(user)
  // }else{
  //   return res.json("Failed")
  // }

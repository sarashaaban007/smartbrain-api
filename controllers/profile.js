  const HandleProfile=(db)=>(erq,res)=>{
  const {id}=req.params;
  db.select('*').from('users').where({id})
  .then(user=>{
    console.log(user);
    if(user.length){
      res.json(user[0])
    }else{
      res.status(400).json('Not Found')}
  })
  .catch(err=>res.status(400).json('Error getting user'))
}
export default HandleProfile;
//   let found=false;
//   database.users.forEach(user=>{
//       if(user.id===id){
//         found=true
//         res.json(user);
//       }
//   })
//  if(!found){
//   res.status(400).json("error loging in")
//  }
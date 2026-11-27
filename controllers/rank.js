  const HandleRank=(db)=>(req,res)=>{
  const {id}=req.body;
   db('users').where({id})
   .increment('entries')
   .returning('entries')
   .then(entries=>{
    res.json(entries[0])
   })
   .catch(err=>res.status(400).json('unable to get entries'))
}
export default HandleRank;
//   let found=false;
//   database.users.forEach(user=>{
//       if(user.id===id){
//         found=true;
//         user.entries ++
//         res.json(user.entries);
//       }
//   })
//  if(!found){
//   res.status(400).json("error logging in")
//  }
const user = require("../models/user");

async function handlerGetAllUsers(req, res) {
  const allusers = await user.find({});
  return res.json(allusers);
}

async function handleGetUserById(req, res) {
  const userbyid = await user.findById(req.params.id);
  if (!userbyid) return res.status(404).json({ error: "User Not Found." });
  return res.json(userbyid);
}

async function handleUpdateUserById(req,res){
    await user.findByIdAndUpdate(req.params.id,req.body);
    return res.json({ status:"Sucessful"});
}

async function handleDeleteUserById(req,res){
    await user.findByIdAndDelete(req.params.id);
    return res.json({ status:"Sucessful"});
}

async function handleCreateUserById(req,res){
    const body = req.body;

    const result = await user.create({
        firstName:body.firstName,
        lastName:body.lastName,
        email:body.email,
        jobTittle:body.jobTittle,
        gender:body.gender,
    })
    console.log(result)
    return res.status(201).json({"status":"Created",
        userid:result._id,
    });
}

module.exports = {
  handlerGetAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateUserById,
};

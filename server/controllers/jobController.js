const Job =
require("../models/Job");

/*
Create
*/

exports.createJob =
async(req,res)=>{

try{

const job =
await Job.create(
req.body
);

res.status(201)
.json({

success:true,

job

});

}

catch(error){

res.status(500)
.json({

success:false,

message:
error.message

});

}

};

/*
Get All
*/

exports.getJobs =
async(req,res)=>{

try{

const jobs =
await Job.find();

res.json({

success:true,

jobs

});

}

catch(error){

res.status(500)
.json({

message:
error.message

});

}

};

/*
Update
*/

exports.updateJob =
async(req,res)=>{

try{

const job =
await Job.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);

res.json({

success:true,

job

});

}

catch(error){

res.status(500)
.json({

message:
error.message

});

}

};

/*
Delete
*/

exports.deleteJob =
async(req,res)=>{

try{

await Job.findByIdAndDelete(
req.params.id
);

res.json({

success:true,

message:
"Deleted"

});

}

catch(error){

res.status(500)
.json({

message:
error.message

});

}

};
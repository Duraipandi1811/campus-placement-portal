const Application =
require(
"../models/Application"
);

/*
Apply
*/

exports.applyJob =
async(
req,
res
)=>{

try{

const {
studentId,
jobId
}
=
req.body;

const exists =
await Application.findOne({

studentId,

jobId

});

if(
exists
){

return res
.status(400)
.json({

success:false,

message:
"Already Applied"

});

}

const app =
await Application.create({

studentId,

jobId

});

res.status(201)
.json({

success:true,

application:
app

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
Get
*/

exports.getApplications =
async(
req,
res
)=>{

try{

const apps =
await Application
.find()

.populate(
"studentId",
"name email"
)

.populate(
"jobId"
);

res.json({

success:true,

applications:
apps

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
Update Status
*/

exports.updateStatus =
async(
req,
res
)=>{

try{

const app =
await Application
.findByIdAndUpdate(

req.params.id,

{
status:
req.body.status
},

{
new:true
}

);

res.json({

success:true,

application:
app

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
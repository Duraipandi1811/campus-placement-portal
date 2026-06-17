const User = require("../models/User");

const bcrypt =
require("bcrypt");

const generateToken =
require("../utils/generateToken");

exports.register =
async (req,res)=>{

try{

const {
name,
email,
password,
role
}=req.body;

const exists =
await User.findOne({
email
});

if(exists){

return res.status(400)
.json({
message:
"User already exists"
});

}

const hashed =
await bcrypt.hash(
password,
10
);

const user =
await User.create({

name,

email,

password:
hashed,

role

});

res.status(201)
.json({

success:true,

token:
generateToken(
user._id
),

user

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

exports.login =
async(req,res)=>{

try{

const {
email,
password
}=req.body;

const user =
await User.findOne({
email
});

if(
!user
){

return res.status(401)
.json({
message:
"Invalid credentials"
});

}

const match =
await bcrypt.compare(
password,
user.password
);

if(
!match
){

return res.status(401)
.json({
message:
"Invalid credentials"
});

}

res.json({

success:true,

token:
generateToken(
user._id
),

user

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
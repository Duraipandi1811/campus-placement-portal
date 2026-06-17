const cloudinary =
require("../config/cloudinary");

const uploadResume =
async(file)=>{

const result =
await cloudinary
.uploader
.upload(

file,

{

folder:
"resume"

}

);

return result;

};

module.exports =
uploadResume;
const express =
require("express");

const router =
express.Router();

const upload =
require(
"../middleware/uploadMiddleware"
);

const {
uploadResume
}
=
require(
"../controllers/userController"
);

router.put(

"/resume",

upload.single(
"resume"
),

uploadResume

);

module.exports =
router;
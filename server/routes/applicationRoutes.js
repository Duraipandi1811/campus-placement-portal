const express =
require("express");

const router =
express.Router();

const {

applyJob,

getApplications,

updateStatus

}
=
require(
"../controllers/applicationController"
);

router.post(
"/apply",
applyJob
);

router.get(
"/",
getApplications
);

router.put(
"/:id",
updateStatus
);

module.exports =
router;
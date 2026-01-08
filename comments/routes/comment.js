const express = require("express");
const router = express.Router();

router.post("/", createComment);
router.get("/", getComments);
module.exports = router;
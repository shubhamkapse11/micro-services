const express = require("express");
const router = express.Router();
const { createSnippetController, getSnippetsController } = require("../controllers/snippet.controller");

router.post("/", createSnippetController);
router.get("/", getSnippetsController);

module.exports = router;
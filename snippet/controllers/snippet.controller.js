const { snippet } = require("../database");
const { randomBytes } = require("crypto");

const createSnippetController = (req, res) => {
    const id = randomBytes(4).toString("hex");
    const { title, content } = req.body;

    snippet.createSnippet(id, title, content, (err, data) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Snippet."
            });
        } else {
            return res.status(201).json(data);
        }
    });
};  

const getSnippetsController = (req, res) => {
    snippet.getSnippets((err, data) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving snippets."
            });
        } else {
            return res.status(200).json(data);
        }   
    });
};

module.exports = {  createSnippetController, getSnippetsController };

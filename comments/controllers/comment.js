const express = require("express");
const router = express.Router();

const createCommentController = (req, res) => {
    const { content } = req.body;
    const id = randomBytes(4).toString("hex");
    comment.createComment(id, content, (err, data) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Comment."
            });
        } else {
            return res.status(201).json(data);
        }
    });
};

const getCommentsController = (req, res) => {
    comment.getComments((err, data) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving comments."
            });
        } else {
            return res.status(200).json(data);
        }   
    });
};

module.exports = {  createCommentController, getCommentsController };    
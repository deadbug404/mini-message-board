const { addMessage } = require("../db/messages");

function add(req,res){
    const {authorName, message} = req.body;
    addMessage(message,authorName);
    res.redirect("/");
}

module.exports = add;
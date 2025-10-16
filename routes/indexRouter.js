const {Router} = require("express");
const { getMessages } = require("../db/messages");
const indexRouter = Router();

indexRouter.get("/", (req,res)=>{
    res.render("index",{messages:getMessages()});
})


module.exports = indexRouter;
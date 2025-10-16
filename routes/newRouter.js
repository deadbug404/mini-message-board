const {Router} = require("express");
const add = require("../controllers/formController");
const newRouter = Router();

newRouter.get("/", (req,res)=>{
    res.render("form");
})
newRouter.post("/", add);

module.exports = newRouter;
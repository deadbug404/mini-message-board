const express = require("express");
const path = require("node:path"); 

const app = express();
const port = 8080;

const indexRouter = require("./routes/indexRouter");
const newRouter = require("./routes/newRouter");

app.set("views",path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/", indexRouter);
app.use("/new", newRouter);


app.listen(port, ()=>{
    console.log(`Listening to http://localhost:${port}`);
})
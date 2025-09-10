const express = require('express')
const app = express()
const path = require("path")
const methodOverride = require ("method-override")
const port = 8080;
const mongoose = require('mongoose')
// const engine = require('ejs-mate')
app.use(express.urlencoded({extended:true}))
app.set("views", path.join(__dirname,"views"))
app.use (methodOverride("_method"))
// app.engine('ejs', engine)
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.use(express.static('public'));

main()
.then(()=>{
    console.log('connected to the data base')
})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust');

} 
app.get("/landing",(req,res)=>{
    res.render("./main/landing.ejs")
})
app.get("/landing/contact",(req,res)=>{
    res.render("./main/contact.ejs")
})
app.get("/landing/dataintegration",(req,res)=>{
    res.render("./main/dataint.ejs")
})
app.get("/landing/risk",(req,res)=>{
    res.render("./main/risk.ejs")
})
app.listen(port,()=>{
    console.log(`the server is listening to the port ${port}`)
})
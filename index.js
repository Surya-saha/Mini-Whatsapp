const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended : true}));
app.use(methodOverride("_method"));

main().then(()=>{
    console.log("connection successful");
})
.catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// let chat1 = new Chat({
//     from:"neha",
//     to: "priya",
//     msg:"send me your exam sheet",
//     created_at: new Date(),
// })
// chat1.save().then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// })

app.get("/", (req, res)=>{
    res.send("root is working");
})

app.get("/chats", async(req, res)=>{
    let chats = await Chat.find();
    // console.log(chats);
    // res.send("working");
    res.render("index.ejs", {chats});
})

app.get("/chats/new", (req, res)=>{
    res.render("new.ejs");
})

app.post("/chats", (req, res)=>{
    let {from, to, msg} = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date(),
    });
    // console.log(newChat);
    newChat.save().then((res)=>{
        console.log("chat was saved");
    })
    .catch((err)=>{
        console.log(err);
    });
    // res.send("working");
    res.redirect("/chats");
})

app.get("/chats/:id/edit", async(req, res)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", {chat});
})

app.patch("/chats/:id", async(req, res)=>{
    let {id} = req.params;
    let {msg : newMsg} = req.body;
    // console.log(newMsg);
    let updatedChat = await Chat.findByIdAndUpdate(id,
         {msg : newMsg},
         {runValidators : true, new : true});
    console.log(updatedChat);
    res.redirect("/chats");
});

app.delete("/chats/:id", async(req,res)=>{
    let {id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
    console.log(deletedChat);
})

app.listen(8080, ()=>{
    console.log("server is listning on port 8080");
})
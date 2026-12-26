let express = require("express");

let app = express();


app.get("/", (req, res) => {
    res.send({ status: 1, msg: "Hello World" })
})

app.get("/news", (req, res) => {
    res.send({ status: 1, msg: "News Page" })
})
app.get("/about", (req, res) => {
    res.send({ status: 1, msg: "about page" })
})
app.listen("8000")
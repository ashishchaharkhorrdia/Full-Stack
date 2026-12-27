let express = require("express");

let app = express();
app.use(express.json())


app.get("/", (req, res) => {
    res.send({ status: 1, msg: "Hello World" })
})

app.get("/news", (req, res) => {
    res.send({ status: 1, msg: "News Page" })
})

app.get("/news/:id", (req, res) => {
    let currentid = req.params.id
    res.send("New News API" + currentid)
})

app.get("/about", (req, res) => {
    res.send({ status: 1, msg: "about page" })
})

app.post("/login", (req, res) => {
    console.log(req.body)
    res.status(200).json({
        status: 1,
        msg: "Login API",
        BodyData: req.body,
        queryData: req.query
    })
    // res.send(
    //     {
    //         status: 1,
    //         msg: "Login API",
    //         BodyData: req.body,
    //         queryData: req.query
    //     }
    // )
})
app.listen("8000")
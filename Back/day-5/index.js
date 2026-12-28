let express = require("express");

let app = express();
app.use(express.json())

let token = "12345"
let pass = "000"

let checkToken = (req, res, next) => {
    // console.log("Token Check Middleware")
    if (req.query.token == "" || req.query.token == undefined) {
        res.send({ status: 0, msg: "Token is required" })

    }
    if (req.query.token != token) {
        res.send({ status: 0, msg: "Token is invalid" })
    }
    next()
}

app.use(checkToken)

app.use((req, res, next) => {
    if (req.query.pass == "" || req.query.pass == undefined) {
        res.send({ status: 0, msg: "Password is required" })
    }
    if (req.query.pass != pass) {
        res.send({ status: 0, msg: "Password is invalid" })
    }
    next()
})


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
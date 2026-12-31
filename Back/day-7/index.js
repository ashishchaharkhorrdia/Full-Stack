let express = require("express");
let app = express();
const dbConnection = require("./dbConnection");

app.use(express.json());

app.get("/", (req, res) => {
    res.send({ status: 1, msg: "Welcome to Express JS" })
})

app.get("/student-read", async (req, res) => {
    let mydb = await dbConnection();
    let studentCollection = mydb.collection("students")
    let data = await studentCollection.find().toArray();

    let resobj = {
        status: 1,
        msg: "Student list",
        data

    }

    res.send(resobj)
})

app.post("/student-insert", async (req, res) => {
    let mydb = await dbConnection();
    let studentCollection = mydb.collection("students")

    let { sName, sEmail } = req.body;
    let obj = { sName, sEmail }

    // let obj = {
    //     sName: req.body.sName,
    //     sEMail: req.body.sEmail,
    // }

    let insertRes = await studentCollection.insertOne(obj);
    let resobj = {
        status: 1,
        msg: "Student Inserted Successfully",
        insertRes
    }
    res.send(resobj)
})




app.listen("5000")
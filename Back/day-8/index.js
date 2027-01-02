let express = require("express");
let app = express();
const dbConnection = require("./dbConnection");
const { ObjectId } = require("mongodb");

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

app.delete("/student-delete/:id", async (req, res) => {
    let { id } = req.params;
    let mydb = await dbConnection();
    let studentCollection = mydb.collection("students")



    let delres = await studentCollection.deleteOne({ _id: new ObjectId(id) })
    let resobj = {
        status: 1,
        msg: "Student Deleted Successfully",
        delres
    }
    res.send(resobj)

})

app.put("/student-update/:id", async (req, res) => {
    let { id } = req.params;
    let mydb = await dbConnection();
    let studentCollection = mydb.collection("students")

    let { sName, sEmail } = req.body;
    let obj = {}
    if (sName !== "" && sName !== undefined && sName !== null) {
        obj['sName'] = sName
    }
    if (sEmail !== "" && sEmail !== undefined && sEmail !== null) {
        obj['sEmail'] = sEmail
    }


    let update = await studentCollection.updateOne({ _id: new ObjectId(id) }, { $set: obj })
    let resobj = {
        status: 1,
        msg: "Student Updated Successfully",
        update
    }
    res.send(resobj)

})

app.listen(8000, () => {
    console.log("Server running on port 8000");
})


let checkToken = (req, res, next) => {
    // console.log("Token Check Middleware")
    if (req.query.token == "" || req.query.token == undefined) {
        res.send({ status: 0, msg: "Token is required" })

    }
    if (req.query.token != process.env.MyToken) {
        res.send({ status: 0, msg: "Token is invalid" })
    }
    next()
}
module.exports = { checkToken }
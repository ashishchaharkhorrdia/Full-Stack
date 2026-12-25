let http = require("http")
let server = http.createServer((req, res) => {
	if (req.url == "/news") {
		let obj = {
			status: 1,
			data: [{
				newsTitle: "CN",
				newsDes: "CN Hello"
			},
			{
				newsTitle: "POGO",
				newsDES: "Pogo hello"
			}
			]
		}
		res.end(JSON.stringify(obj))
	}
	if (req.url == "/about") {
		let obj2 = {
			status: 1,
			data: [{
				aboutname: "AAJ TAK",
				aboutDec: "Media"

			},
			{
				aboutname: "ABV",
				aboutDec: "MEdia"
			}
			]
		}
		res.end(JSON.stringify(obj2))


	}
	if (req.url == "/course") {
		let obj3 = {
			status: 1,
			data: [{
				courseName: "React",
				courseDec: "React is a JS Library"
			},
			{
				courseName: "Node",
				courseDec: "Node is a JS Runtime"
			}
			]
		}
		res.end(JSON.stringify(obj3))


	}
	if (req.url == "/contact") {
		let obj4 = {
			status: 1,
			data: [{
				contactName: "CyberNinjas",
				contactDec: "CyberNinjas is a IT Company"
			}]
		}
		res.end(JSON.stringify(obj4))
	}
	if (req.url == "/") {
		res.end("Welcome to CyberNinjas <br> Start your journey with us")


	}
})
server.listen("8000")

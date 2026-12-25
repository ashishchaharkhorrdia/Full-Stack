const {addTocart,changeqty,name} = require("./addmod")

console.log("Ashish Chahar")
console.log("CyberNinjas")
let l = [10,20,30,40,50,60]
l.forEach((value,index)=>{
	console.log(value,index)
})
console.log(addTocart());
console.log(changeqty());
console.log(name);

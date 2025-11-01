const os = require('os')
//info about current user
const user=os.userInfo()
console.log(user)

//method returns the system uptime in seconds
console.log(os.uptime())
const currentOS ={
    name:os.type(),//Return OS name
    release:os.release(),
    totalmem:os.totalmem(),//Returns total system memory(bytes)
    freemem:os.freemem()//Returns free system memory(bytes)

}
console.log(currentOS)
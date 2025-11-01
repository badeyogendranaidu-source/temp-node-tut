const http = require("http")//loads node built-in module,it helps to create a web browser
const server = http.createServer((req,res)=>{//createa an HTTP server
    if(req.url==="/"){//routing --check URL and send Home page
        return res.end("welcome to Home page")
    }
    else if(req.url=="/about"){//send about page response
        return res.end("About us page")
    }
    else{
        return res.end("404 page not found")
    }
})
server.listen(5000,()=>{//start server
    console.log("server running")
})
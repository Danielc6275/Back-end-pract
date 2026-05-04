const http = require('http')

// const server = http.createServer((req,res) => {
//    res.end('Welcome')
//})

// Using Event Emitter API
const server = http.createServer()
// emits request event
// subscribe to it / listen for it / respond to it
server.on('request', (req, res) => {
    res.end(`<h1>Welcome</h1>`)
}) 
// the server uses the on method to listen 
// for the request event, similar to the event emitter.

server.listen(5000)

// nodejs.org
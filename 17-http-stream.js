const http = require('http')
const fs = require('fs')

http.createServer(function(req, res) {
    // const text = fs.readFileSync('./content/big.txt', 'utf8')
    // res.end(text)
    const fileStream = fs.createReadStream('./content/big.txt', 'utf8')
    fileStream.on('open', () => {
        fileStream.pipe(res) 
        // this pushes from the read stream to the write stream.
    })
    fileStream.on('error', (err) => {
        res.end(err)
    })
})
.listen(5000)

// response headers are now in chunks, 
// so we can start sending data before 
// we have the entire file in memory.
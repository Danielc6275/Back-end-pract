const {createReadStream} = require('fs')

const stream = createReadStream('./content/big.txt', {highWaterMark: 90000, 
    encoding: 'utf8'
})

// this is a function used to read big files, 
// it will read the file in chunks and it will emit an event when it has a chunk of data

// default 64 kb
// last buffer - remainder
// highWaterMark - control size
// const stream = createReadStream('./content/big.txt', {highWaterMark: 90000})
// const stream = createReadStream('../content/big.txt', { encoding: 'utf8' })

stream.on('data', (result) => {
    console.log(result)
})

stream.on('error', (err) => console.log(err))



// const { readFileSync, writeFileSync } = require('fs')
// console.log('start')
// const first = readFileSync('./content/first.txt', 'utf8')
// const second = readFileSync('./content/second.txt', 'utf8')

// writeFileSync(
//     './content/result-sync.txt',
//     `Here is the result : ${first}, ${second}`,
//     { flag: 'a' }
// )
// console.log('done with this task')
// console.log('starting the next one')
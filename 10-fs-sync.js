const {readFileSync, writeFileSync} = require('fs');
// const fs = require('fs') // another way to access the file system module
console.log('START')

const first = readFileSync('./content/first.txt', 'utf8');
const second = readFileSync('./content/second.txt','utf8');

writeFileSync(
    './content/result-sync.txt',
    `Here is the result: ${first}, ${second}`,
    {flag: 'a'} // this flag is used to append the content to the file instead of overwriting it
)
console.log('DONE WITH THIS TASK')
console.log('STARTING THE NEXT ONE')
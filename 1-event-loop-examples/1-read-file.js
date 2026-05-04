const { readFile } = require('fs');

console.log('started a first task')
// CHECK FILE PATH!!!!
readFile('./content/first.txt','utf8', (err, result) => {
    if (err) {
        console.log(err)
        return
    } 
    // This readFile function returned its value after 2 seconds, but the rest of the code continued to run
    
    console.log(result)
    console.log('completed first task')
})

/* 
- The reason why readFile returned after the console.log('starting next task')
is because readFile is an asynchronous function. 
- If we had used readFileSync, it would have blocked the execution of the rest 
    of the code until it finished reading the file, and we would have seen 
    'completed first task' before 'starting next task'.
- We can make our own asynchronous functions using callbacks, promises, or async/await.
*/

console.log('starting next task')

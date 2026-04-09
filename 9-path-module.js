const path = require('path');

console.log(path.sep)
// returns platform specific separator

const filePath = path.join('/content','subfolder','test.txt')
console.log(filePath)
// Joins the sequence of path segments using the platform-specific separator.
// It also normalizes the resulting path.

const base = path.basename(filePath)
console.log(base)
// This one returns the last portion of the path, which is the file name in this case.

const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt')
console.log(absolute)
// This method resolves a sequence of paths or path segments into an absolute path.


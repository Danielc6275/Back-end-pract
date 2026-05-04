// npm - global command that comes with node.
// npm --version

// local dependency - use it in this particular project
// npm i <packageName>

// global dependency - use it in any project
// npm install -g <packageName>
// sudo npm install -g <packageName> (mac)

// npm init -y (creates package.json file with default values)
// manual approach (create package.json in the root, create properties etc)
// npm install <packageName> (installs a package and adds it to dependencies in package.json)
// npm install <packageName> --save-dev (installs a package and adds it to devDependencies in package.json)

// The package.json file is important for installing the dependencies of a project. 
// Dependencies are stored in the node_modules folder, which is created when you run npm install.

const _ = require('lodash');

const items = [1, [2, [3, [4]]]];
const newItems = _.flattenDeep(items);
console.log(newItems);
console.log('hello beautiful people');

/* Important info:

- If you use a gitignore on the node modules but push the package.json file,
    anyone can clone the repo and run npm install to get all the dependencies.

- https://nodesource.com/blog/the-basics-of-package-json
    */
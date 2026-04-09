// CommonJS, every file is module (by default)
// Modules - Encapsulated Code (only share minimum)

const names = require('./4-names')
// or you could do const {john, peter} = require('./4-names')
const sayHi = require('./5-utils')
const data = require('./6-alternative-flavor')
/******** ***** ******/
require('./7-mind-grenade.js')
/* this runs the 7-mind-grenade file without a variable declaration */

sayHi('Danny boy')
sayHi(names.john)
sayHi(names.peter)

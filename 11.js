const _ = require('lodash')
const { log } = require('node:console')

const items = [1, [2, [3, [4]]]]
const newitems = _.flattenDeep(items)
console.log(newitems);

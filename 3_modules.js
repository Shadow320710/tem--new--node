// CommonJS, every file is a module {by default}
// MOdules - encapsulated code {only for share minimum}


const sayHi = (name) => {
    console.log(`Hello there ${name}`);
};

module.exports = sayHi
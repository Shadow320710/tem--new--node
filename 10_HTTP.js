const http = require('http')

const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.end('Welcome to our homepage')
    }
    if(req.url === '/about'){
        res.end('this is my short history about history')
    }
    res.end(`
    <h1>404 Not Found</h1>
<a href="/">home page</a>
        `)
})

server.listen(5000)
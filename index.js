const express = require('express')
const app = express()

// parse JSON data coming in the request body
app.use(express.json())

// gain access to my routes
app.use('/members', require('./routes/members'))

const port = process.env.port || 3650
app.listen(port, ()=> console.log(`Server started on port ${port}`))
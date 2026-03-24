const express = require("express")
const cors = require("cors")
const fs = require('fs')

const app = express()
app.use(express.json())
app.use(cors())

try {
    if(!fs.existsSync('./database/data.json')){
        fs.writeFileSync('./database/data.json', JSON.stringify(JSON.parse('[]')), 'utf-8' )
    }   
} catch (error) {
    console.log(error)
}

app.post("/", (req, res)=>{
    const email = req.body.email
    const password = req.body.password
    
    let data = fs.readFileSync('./database/data.json', "utf-8")
    data = JSON.parse(data)

    data.map((e)=>{
        if(e.email == email && e.password == password){
            return res.json({"success" : "true"})
        }
    }) 
    return res.json({"success" : "false"})
})


app.post("/signup", (req,res)=>{
    const username = req.body.username
    const email = req.body.email
    const password = req.body.password
    const number = req.body.number

    let data = fs.readFileSync('./database/data.json', "utf-8")
    data = JSON.parse(data)
    data.push({
        username : username, 
        email : email,
        password :password,
        number : number
    })

    fs.writeFileSync("./database/data.json", JSON.stringify(data) , "utf-8")
    res.json({
        "success" : "true"
    })
})

app.get("/", (req,res)=>{
    res.send("helo")
})

module.exports = app
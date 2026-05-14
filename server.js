const express = require("express")
const axios = require("axios")
require("dotenv").config()
const port = process.env.port
const app = express()

app.get("/", (req, res) => {
    res("Home")
})

app.get("/api/fun-fact",async (req, res) => {
    try {
   const apiCall = await axios.get("https://uselessfacts.jsph.pl/api/v2/facts/random")
        const response = {fact:apiCall.data.text}
        res.send(response)
} catch (e) {
        console.error(e.message)
        res.sendStatus(500)
        res.send({error:"Could not fetch fun fact"})
    }
})
app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`)
})
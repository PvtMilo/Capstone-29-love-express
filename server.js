import express from "express";
import axios from "axios";
import bodyParser from "body-parser"



const app = express();
const port = 3000;
const BASE_URL = "https://randomuser.me/api"

app.set("view engine", "ejs");
app.use(express.static('public'))
app.use(bodyParser.urlencoded())
app.use(bodyParser.json())

app.get("/", (req, res) => {
  res.render("index.ejs" , {data : null});
});

app.post("/form-data", async (req, res) => {
    try {
        // console.log(req.body)
        // converting gender 
        const username = req.body.username
        const gender = req.body.gender  === "male" ? "female" : "male"
        const response = await axios.get(BASE_URL + "?" + "gender=" + gender )
        // console.log(response.data)
        const unpack = response.data.results[0]
        // console.log("this is unpack: ", unpack)
        res.render("index.ejs", {data : unpack , username : username})
    } catch (error) {
        console.log(error)
    }
})

app.listen(port, () => {
    console.log(`The server is running on http://localhost:${port}`)
})
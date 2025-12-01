const express = require("express")

const app = express()

const port = 3000

const postsData = require("./MOCK_DATA.json")

app.get("/" , (req, res) => {
    res.status(200).json({message : "Welcome To Our Website", ok: true})
})

app.get("/posts" , (req , res) => {
    res.json(postsData)
})

app.get("/posts/:id" , (req , res) => {
    const id = req.params.id
    const post = postsData.find(p => p.id === Number(id))

    if (!post) {
        res.status(404).json({message: "Post Not Found" , ok: false})
    } else {
        res.json(post)
    }

})

app.listen(port , () => {
    console.log(`Server started on : http://localhost:${port}`)
})
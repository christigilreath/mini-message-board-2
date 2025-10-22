import express from 'express'

import addMessage from '../controllers/new.js'

const newRouter = express.Router()

newRouter.get("/",(req,res)=>{
    res.render("new", {title: "New Message"})
})

newRouter.post("/", addMessage)

export default newRouter
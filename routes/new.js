import express from 'express'
import {body} from 'express-validator'

import addMessage from '../controllers/new.js'

const messageValidation = [
    body('username').trim().isAlpha().withMessage("Username must only contain letters"),
    body('message').isLength({min: 1}).withMessage("Message cannot be blank")
]

const newRouter = express.Router()

newRouter.get("/",(req,res)=>{
    res.render("new", {title: "New Message"})
})

newRouter.post("/", messageValidation, addMessage)

export default newRouter
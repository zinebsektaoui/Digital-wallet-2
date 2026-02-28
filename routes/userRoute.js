const express = require("express")
const router = express.Router()
const {addUser, getUsers, getUserById, dropUser, updateUser } = require("../controllers/userContoller")
const {checkFields, checkMail} = require("../middlewares/userMiddleware")

router.post('/users', checkFields, checkMail, addUser)
router.get('/users', getUsers)
router.get('/users/:id', getUserById)
router.delete('/users/:id', dropUser)
router.put('/users/:id', updateUser)

module.exports = router
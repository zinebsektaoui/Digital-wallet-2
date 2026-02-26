const {readData, writeData} = require('../data/store')

function addUser(req, res){
    const data = readData()
    const {name, email, phone} = req.body
    if(!name || !email || !phone){
        return res.status(400).json({message : "Tous les champs sont obligatoires"})
    }
    const user = {
        id : Date.now(),
        name : name,
        email : email,
        phone : phone
    }
    data.users.push(user)
    writeData(data)
    return res.status(200).json({message : "Created"})
}

function getUsers(req, res) {
    const data = readData()
    if(data.users == 0){
        return res.status(400).send({message : "No users found"})
    }
    res.status(200).json(data.users)
}

function getUserById(req, res){
    const data = readData()
    const {id} = req.params
    const findUser = data.users.find((el) => el.id == id)
    if(!findUser){
        return res.status(400).send({message : "User not found"})
    }
    res.status(200).json(findUser)
}

function dropUser(req, res){
    const data = readData()
    const {id} = req.params
    const findUserIndex = data.users.findIndex((el) => el.id == id)
    if(findUserIndex == -1){
        return res.status(404).json({message : "User not found"})
    }
    data.users.splice(findUserIndex, 1)
    writeData(data)
    return res.status(200).send({message : "User deleted"})
}

function updateUser(req, res){
    const data = readData()
    const {id} = req.params
    const findUser = data.users.find((el) => el.id == id)
    if(!findUser){
        return res.status(404).json({message : "User not found"})
    }
    const {name, email, phone} = req.body
    if(!name || !email || !phone){
        return res.status(400).json({message : "You must fill all fields"})
    }
    findUser.name = name
    findUser.email = email
    findUser.phone = phone
    writeData(data)
    return res.status(200).json({message : "User updated"})
}
module.exports = {addUser, getUsers, getUserById, dropUser, updateUser}
const {readData, writeData} = require("../data/store")
const { param } = require("../routes/walletRoute")

function addWallet(req, res){
    const data = readData()
    const {user_id, name} = req.body
    const findUser = data.users.find((u) => u.id == user_id)
    if (!user_id || !name){
        return res.status(400).json({message : "You must fill all fields !"})
    }else if(!findUser){
        return res.status(400).json({message : "User does not exist !"})
    }
    const wallet = {
        id : Date.now(),
        user_id : user_id,
        name,
        solde : 0
    }
    data.wallets.push(wallet)
    writeData(data)
    return res.status(200).json({message : "Created"})
}

function getAllWallets(req, res){
    const data = readData()
    if(data.wallets.length == 0){
        return res.status(404).json({message : "There is no wallets !"})
    }
    return res.status(200).send(data.wallets)
}

function getWalletById(req, res){
    const data = readData()
    const {id} = req.params
    const findWallet = data.wallets.find(wallet => wallet.id == id)
    if(!findWallet){
        return res.status(404).json({message : "Wallet not found !"})
    }
    return res.status(200).send(findWallet)
}

function dropWallet(req, res){
    const data= readData()
    const {id} = req.params
    const findIndex = data.wallets.findIndex((w) => w.id == id)
    if(findIndex == -1){
        return res.status(404).json({message : "Wallet not found !"})
    }
    data.wallets.splice(findIndex, 1)
    writeData(data)
    return res.status(200).json({message : "Wallet deleted successfully"})
}

function updateWallet(req, res){
    const data = readData()
    const {id} = req.params
    const findWallet = data.wallets.find((w) => w.id == id)
    if(!findWallet){
        return res.status(404).json({message : "Wallet not found !"})
    }
    const {user_id, name, solde} = req.body
    const newWallet = {
        user_id,
        name,
        solde
    }
    findWallet.user_id = user_id
    findWallet.name = name
    findWallet.solde = solde
    writeData(data)
    return res.status(200).json({message : "Wallet updated"})
}

function deposit(req, res){
    const data = readData()
    const {id} = req.params
    const findWallet = data.wallets.find(w => w.id == id)
    if(!findWallet){
        return res.status(404).json({message : "Wallet not found"})
    }
    const {solde} = req.body
    if(solde < 0){
        return res.status(400).json({message : "The amount must be positive"})
    }
    findWallet.solde += parseInt(solde)
    writeData(data)
    return res.status(200).json({message : "Amount deposited successfully"})
}

function withdraw(req, res){
    const data = readData()
    const {id} = req.params
    const findWallet = data.wallets.find(w => w.id == id)
    if(!findWallet){
        return res.status(400).json({message : "Wallet not found !"})
    }
    const {solde} = req.body
    if(solde > findWallet.solde){
        return res.status(400).json({message : "the amount is insufficient !"})
    }
    findWallet.solde -= parseInt(solde)
    writeData(data)
    return res.status(200).json({message : "Amout withdrawed successfully"})
}
module.exports = {addWallet, getAllWallets, getWalletById, dropWallet, updateWallet, deposit, withdraw}
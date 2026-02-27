const express = require('express')
const router = express.Router()
const {addWallet, getAllWallets, getWalletById, dropWallet, updateWallet, deposit, withdraw} = require('../controllers/walletController')

router.post('/wallets', addWallet)
router.get('/wallets', getAllWallets)
router.get('/wallets/:id', getWalletById)
router.delete('/wallets/:id', dropWallet)
router.put('/wallets/:id', updateWallet)
router.post('/wallets/:id/deposit', deposit)
router.post('/wallets/:id/withdraw', withdraw)

module.exports = router
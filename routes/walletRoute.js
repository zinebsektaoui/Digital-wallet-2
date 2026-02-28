const express = require('express')
const router = express.Router()
const {addWallet, getAllWallets, getWalletById, dropWallet, updateWallet, deposit, withdraw} = require('../controllers/walletController')
const {checkFields, amountWithdraw, amountDeposit} = require('../middlewares/walletMiddleware')

router.post('/wallets', checkFields, addWallet)
router.get('/wallets', getAllWallets)
router.get('/wallets/:id', getWalletById)
router.delete('/wallets/:id', dropWallet)
router.put('/wallets/:id', updateWallet)
router.post('/wallets/:id/deposit', amountDeposit, deposit)
router.post('/wallets/:id/withdraw', amountWithdraw, withdraw)

module.exports = router
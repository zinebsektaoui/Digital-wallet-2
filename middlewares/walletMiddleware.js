function checkFields(req, res, next){
    const {user_id, name} = req.body
    if(!user_id || !name){
        return res.status(400).json({message : "You must fill all fields !"})
    }
    next()
}

function amountDeposit(req, res, next){
    const {solde} = req.body
       if(solde < 0){
        return res.status(400).json({message : "The amount must be positive"})
    }
    next()
}

function amountWithdraw(req, res, next){
    const {solde} = req.body
    if(solde > findWallet.solde){
        return res.status(400).json({message : "the amount is insufficient !"})
    }
    next()
}
module.exports = {checkFields, amountDeposit, amountWithdraw}
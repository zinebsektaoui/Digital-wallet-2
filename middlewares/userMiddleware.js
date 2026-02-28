function checkFields(req, res, next) {
    const {name, email, phone} = req.body
    if(!name || !email || !phone){
        return res.status(400).json({message : "You must fill the name, the email and the phone number !"})
    }
    next()
}

function checkMail(req, res, next) {
    const {email} = req.body
    const mailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if(!mailRegex.test(email)){
        return res.status(400).json({message : "Invalid email format"})
    }
    next()
}

module.exports = {checkFields, checkMail}
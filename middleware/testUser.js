const { BadRequestError } = require('../errors')

const testUser = async (req, res, next) => {
    if (req.user.testUser) {
        throw new BadRequestError('Account Read-Only!')
    }
    next()
}

module.exports = testUser
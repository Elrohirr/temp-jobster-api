require('dotenv').config()

const connectDB = require('./db/connect')
const Job = require('./models/Job')

const jsonMockData = require('./MOCK_DATA.json')

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        await Job.deleteMany()
        await Job.create(jsonMockData)
        console.log('DB connected')
        process.exit(0)
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

start()
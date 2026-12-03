const app = require('./src/app');
const dotenv = require('dotenv');
dotenv.config();



function startServer() {
    const PORT = process.env.PORT;
    try{
        app.listen(PORT , () => {
            console.log(`Server is running on port ${PORT}`);
        });     
    } catch (error) {
        console.error('Error starting the server:', error);
    }
}

startServer();
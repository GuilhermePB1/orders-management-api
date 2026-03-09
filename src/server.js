const config = require('./config/env.js');
const app = require('./app.js');

app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});
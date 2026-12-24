const mongoose = require('mongoose');
const env = require('dotenv');

let server;

// Handling uncaughtException
process.on('uncaughtException',err =>{
  console.log(err.name,err.message)
  console.log('uncaughtException ...:Shutdown the application')
    process.exit(1)
})

env.config({ path: './.env' });
const app = require('./app');

// db connection
const db = process.env.DATABASE_URL.replace(
  '<password>',
  process.env.DATABASE_PASSWORD,
);

mongoose
  .connect(db)
  .then(() => {
    console.log('DB Connection Successfully👌');
    const port = process.env.PORT;
    server = app.listen(port, () => {
      console.log(`server runs on port ${port} 👌`);
    });
  })
  .catch(err => {
    console.log('Database connection failed:', err.name, err.message);
    process.exit(1);
});

// Handling unhandled rejection
process.on('unhandledRejection',err =>{
  console.log(err.name,err.message)
  console.log('unhanled rejection occurs ...:Shutdown the application')
  if (server) {
    server.close(() => {
      process.exit(1)
    })
  } else {
    process.exit(1)
  }
})
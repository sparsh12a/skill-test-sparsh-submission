const { corsPolicy } = require("./cors");
const { db, testDbConnection } = require("./db");
const { env } = require("./env");


testDbConnection()
  .then(() => {
    console.log("DB connection successful");
  })
  .catch((err) => {
    console.log("Error in DB connection:", err);
  });



module.exports = {
  cors: corsPolicy,
  db,
  env,
  testDbConnection
};


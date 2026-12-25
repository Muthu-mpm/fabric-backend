"use strict";
require("dotenv").config();

// Cloud Run does not ship .env, so keep a fallback for deploys that do not set MONGO_URI.
const DEFAULT_MONGO_URI =
  "mongodb+srv://muthushader:Gr04KKd3lt9HUEhh@findzy.zjz2nsb.mongodb.net/oyna?retryWrites=true&w=majority&appName=findzy";

module.exports = process.env.MONGO_URI || DEFAULT_MONGO_URI;

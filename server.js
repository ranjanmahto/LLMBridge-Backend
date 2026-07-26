require('dotenv').config();
require('@opentelemetry/auto-instrumentations-node/register');

const express= require('express');
const cors= require('cors');

const summarizeRouter= require('./routes/summarize');
const rateLimit = require("express-rate-limit");

const app= express();
const PORT= process.env.PORT || 5000;

app.use(cors());
app.use(express.json({
    limit: '3mb'
}));


app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
  })
);

app.use('/api/summarize', summarizeRouter);

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running globally on port ${PORT}`);
});
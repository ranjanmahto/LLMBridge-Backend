const HfInference = require("@huggingface/inference").HfInference;

const dotenv= require('dotenv');
dotenv.config();
const summarizerClient = new HfInference(process.env.HF_TOKEN);

module.exports = { summarizerClient };
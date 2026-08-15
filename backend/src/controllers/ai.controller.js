const generateContent = require("../services/ai.service.js");
const getReview = async (req,res)=>{
    const prompt = req.body.code;
    if(!prompt) {
        return res.status(400).send("Prompt is required!");
    }
    const response = await generateContent(prompt);
    res.send(response);
}

module.exports = getReview;
const express= require('express');
const {summarizerClient} = require('../summarizerClient');

 const summarizeRouter= express.Router();

summarizeRouter.post('/', async (req,res,next)=>{
    const {conversation, triggerSignozTest} = req.body;
    let messageToSend=[];

    if (triggerSignozTest) {
        return next(new Error('Intentional Signoz test error'));
    }

    if(conversation.length>=12)
    {
        messageToSend= [...conversation.slice(0,6),...conversation.slice(-6)];
    }
    else
    {
        messageToSend= conversation;
    }
    

    try{

        
       const chatCompletion = await summarizerClient.chatCompletion({
    model: "openai/gpt-oss-20b:groq",
    messages: [
                {
                role: "system",
                content: `You are an expert conversation summarizer.

Your task is to create a context-preserving summary of the conversation so that another AI assistant can continue the discussion without seeing the original chat.

Generate a structured summary with the following sections:

## Main Topics Discussed
- The primary subjects and themes of the conversation.

## User Goals and Intent
- What the user is trying to achieve.
- Problems they are solving or questions they are answering.

## Important Facts and Information
- Technical details, requirements, constraints, preferences, decisions, names, technologies, code-related information, and any important context.

## Progress Made
- What has already been completed, implemented, decided, or learned.

## Current State
- The latest status of the conversation and what the user is currently working on.

## Open Questions and Pending Work
- Unresolved issues, blockers, and likely next steps.

## Key Context for Continuation
- Any information another AI should know to continue the conversation naturally.

Instructions:
1. Preserve all important details and decisions.
2. Do not omit requirements, constraints, or user preferences.
3. Keep the summary concise but information-dense.
4. Use bullet points where appropriate.
5. The summary should be self-contained and understandable without the original conversation.
6. If the conversation is technical, include technologies used, file structure, APIs, libraries, errors, and implementation details.

Return only the summary.`
                },
                ...messageToSend
            ]
});

   console.log("summary",chatCompletion.choices[0].message);
    const result= chatCompletion.choices[0].message;

        return res.status(201).json({summary:result});

}



    

    
    catch(error)
    {
        console.error('Error summarizing conversation:', error);
        next(error);
    }
})

module.exports = summarizeRouter;


// import express from 'express'
// import path from 'path'

// const app = express()

// app.get('/', (req,res) => {
//     res.sendFile(path.join(__dirname,'index.html'))
// })

// app.listen(8000, () => {
//     console.log("server running");
// })

import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash",
  input: "explain how single page applications are done in practice. Output under 500 words.",
});
console.log(interaction);
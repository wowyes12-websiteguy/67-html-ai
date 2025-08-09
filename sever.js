import OpenAI from 'openai';
import { Chat } from 'openai/resources/index.mjs';

const openai = new OpenAI();


async function main() {
    var user_input = document.getElementById("inputforresponse")
    while (true) {
         var response = await openai.chat.completions.create({
            messages: [{role: "assistant", content: "Your an ai that LOVES computer logic and CANNOT STOP TALKING ABOUT IT!"},
                      {role : "user", content : user_input}
            ]
        });
    }
    
}
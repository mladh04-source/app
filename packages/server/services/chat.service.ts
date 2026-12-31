import fs from 'fs';
import path from 'path';
import { conversationRepository } from '../repositories/conversation.repository';
import type { Message } from '../repositories/conversation.repository';
import { OpenAI } from 'openai/client.js';
import template from '../prompts/chatbot.txt';

const client = new OpenAI({
   baseURL: 'https://openrouter.ai/api/v1',
   apiKey: process.env.OPENAI_API_KEY,
});

const parkInfo = fs.readFileSync(
   path.join(__dirname, '..', 'prompts', 'WonderWorld.md'),
   'utf-8'
);
const instructions = template.replace('{{parkInfo}}', parkInfo);

type Chatresponse = {
   id: string;
   message: string;
};

export const chatService = {
   async sendMessage(
      messages: Message[],
      conversationId: string
   ): Promise<Chatresponse> {
      const response = await client.responses.create({
         model: 'openrouter/free',
         instructions,
         input: messages,
         temperature: 0.2,
         max_output_tokens: 200,
      });

      conversationRepository.setLastResponseId(conversationId, messages);

      return {
         id: response.id,
         message: response.output_text,
      };
   },
};

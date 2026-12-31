import type { Request, Response } from 'express';
import { chatService } from '../services/chat.service';
import { z } from 'zod';
import { conversationRepository } from '../repositories/conversation.repository';

const chatSchema = z.object({
   prompt: z
      .string()
      .trim()
      .min(1, 'Prompt is required')
      .max(1000, 'Prompt is too long (max 1000 characters)'),
   conversationId: z.string().uuid(),
});

export const chatController = {
   async sendMessage(req: Request, res: Response) {
      const parseResult = chatSchema.safeParse(req.body);
      if (!parseResult.success) {
         res.status(400).json(parseResult.error.format());
         return;
      }

      const { prompt, conversationId } = req.body;
      const messages =
         conversationRepository.getLastResponseId(conversationId) || [];

      messages.push({
         role: 'user',
         content: prompt,
      });

      try {
         const response = await chatService.sendMessage(
            messages,
            conversationId
         );

         messages.push({
            role: 'assistant',
            content: response.message,
         });

         res.json({ message: response.message });
      } catch (error) {
         res.status(500).json({ error: 'Failed to generate a response.' });
      }
   },
};

export type Message = {
   role: 'user' | 'assistant';
   content: string;
};

const conversations = new Map<string, Message[]>();

export const conversationRepository = {
   getLastResponseId(conversationId: string) {
      return conversations.get(conversationId);
   },

   setLastResponseId(conversationId: string, messages: Message[]) {
      return conversations.set(conversationId, messages);
   },
};

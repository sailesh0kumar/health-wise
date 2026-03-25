import { Schema, Document, model, models } from 'mongoose';

export interface IChatMessage extends Document {
  userId: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const ChatMessageSchema = new Schema<IChatMessage>({
  userId: { type: String, required: true },
  role: { type: String, enum: ['user', 'assistant'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

export default models.ChatMessage || model<IChatMessage>('ChatMessage', ChatMessageSchema);

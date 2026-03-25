import mongoose, { Schema, Document, model, models } from 'mongoose';

export interface IUser extends Document {
  userId: string;
  name: string;
  age: number;
  city: string;
  allergies: string[];
  diet_type: string;
  sleep_hours: number;
  activity_level: string;
  created_at: Date;
}

const UserSchema = new Schema<IUser>({
  userId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  city: { type: String, default: '' },
  allergies: { type: [String], default: [] },
  diet_type: { type: String, default: 'vegetarian' },
  sleep_hours: { type: Number, default: 7 },
  activity_level: { type: String, default: 'moderate' },
  created_at: { type: Date, default: Date.now },
});

export default models.User || model<IUser>('User', UserSchema);

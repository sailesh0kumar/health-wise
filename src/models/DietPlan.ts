import { Schema, Document, model, models } from 'mongoose';

export interface IDietPlan extends Document {
  userId: string;
  generated_at: Date;
  weekly_plan: Record<string, { breakfast: string; lunch: string; dinner: string }>;
  foods_to_avoid: string[];
  home_remedies: string[];
  kadha_recipe: string;
  general_tips: string;
}

const DietPlanSchema = new Schema<IDietPlan>({
  userId: { type: String, required: true },
  generated_at: { type: Date, default: Date.now },
  weekly_plan: { type: Schema.Types.Mixed, default: {} },
  foods_to_avoid: { type: [String], default: [] },
  home_remedies: { type: [String], default: [] },
  kadha_recipe: { type: String, default: '' },
  general_tips: { type: String, default: '' },
});

export default models.DietPlan || model<IDietPlan>('DietPlan', DietPlanSchema);

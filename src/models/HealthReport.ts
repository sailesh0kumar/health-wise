import { Schema, Document, model, models } from 'mongoose';

export interface IHealthReport extends Document {
  userId: string;
  generated_at: Date;
  frequency_analysis: string;
  root_causes: string[];
  pattern_summary: string;
  medicines_history: string[];
  report_text: string;
  illness_frequency: { illness: string; count: number }[];
}

const HealthReportSchema = new Schema<IHealthReport>({
  userId: { type: String, required: true },
  generated_at: { type: Date, default: Date.now },
  frequency_analysis: { type: String, default: '' },
  root_causes: { type: [String], default: [] },
  pattern_summary: { type: String, default: '' },
  medicines_history: { type: [String], default: [] },
  report_text: { type: String, default: '' },
  illness_frequency: {
    type: [{ illness: String, count: Number }],
    default: [],
  },
});

export default models.HealthReport || model<IHealthReport>('HealthReport', HealthReportSchema);

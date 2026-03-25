import { Schema, Document, model, models } from 'mongoose';

export interface IMedicine {
  name: string;
  dosage: string;
  duration: string;
}

export interface IPrescription extends Document {
  userId: string;
  date: string;
  illness_name: string;
  symptoms: string[];
  medicines: IMedicine[];
  notes: string;
  image_url?: string;
  outcome?: string;
  created_at: Date;
}

const MedicineSchema = new Schema<IMedicine>({
  name: { type: String, default: '' },
  dosage: { type: String, default: '' },
  duration: { type: String, default: '' },
});

const PrescriptionSchema = new Schema<IPrescription>({
  userId: { type: String, required: true },
  date: { type: String, required: true },
  illness_name: { type: String, required: true },
  symptoms: { type: [String], default: [] },
  medicines: { type: [MedicineSchema], default: [] },
  notes: { type: String, default: '' },
  image_url: { type: String, default: '' },
  outcome: { type: String, default: 'resolved' },
  created_at: { type: Date, default: Date.now },
});

export default models.Prescription || model<IPrescription>('Prescription', PrescriptionSchema);

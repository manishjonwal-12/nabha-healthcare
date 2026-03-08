import { config } from 'dotenv';
config();

import '@/ai/flows/doctor-ai-assisted-prescription-flow.ts';
import '@/ai/flows/patient-ai-symptom-analysis-flow.ts';
import '@/ai/flows/tts-flow.ts';

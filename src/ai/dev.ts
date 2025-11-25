import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-security-suggestions.ts';
import '@/ai/flows/generate-project-documentation.ts';
import '@/ai/flows/suggest-security-improvements.ts';
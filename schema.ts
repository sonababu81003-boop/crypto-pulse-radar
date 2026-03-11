import { z } from "zod";

export const alertSchema = z.object({
  type: z.string(),
  message: z.string(),
});

export const btcStatusSchema = z.object({
  currentPrice: z.number(),
  probabilityScore: z.number(),
  liveConnection: z.boolean(),
  alerts: z.array(alertSchema),
  reasoning: z.string(),
  lastUpdated: z.string(),
});

export type Alert = z.infer<typeof alertSchema>;
export type BtcStatus = z.infer<typeof btcStatusSchema>;

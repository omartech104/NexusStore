import { z } from 'zod';

export const CreateOrderSchema = z.object({
  itemName: z.string(),
  price: z.number().positive(),
  playerId: z.string().min(5),
});

export type OrderDTO = z.infer<typeof CreateOrderSchema>;

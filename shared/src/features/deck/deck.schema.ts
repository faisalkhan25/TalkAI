import {z} from 'zod'


export const deckSchema = z.object({
    title: z.string().min(1).max(300)
});



export type Deck = z.infer<typeof deckSchema>;
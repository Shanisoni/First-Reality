import { z } from "zod";

export const messageInputSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
    email: z.string().email("Please enter a valid email address"),
    message: z.string().min(10, "Message must be at least 10 characters").max(2000, "Message is too long"),
});

export type MessageInput = z.infer<typeof messageInputSchema>;

export type MessageResponse = {
    id: number;
    name: string;
    email: string;
    message: string;
    createdAt: string;
};

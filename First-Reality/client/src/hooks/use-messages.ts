import { useMutation } from "@tanstack/react-query";
import { type MessageInput, type MessageResponse } from "@/lib/schemas";
import { useToast } from "@/hooks/use-toast";
import confetti from "canvas-confetti";

export function useCreateMessage() {
  const { toast } = useToast();

  return useMutation<MessageResponse, Error, MessageInput>({
    mutationFn: async (data: MessageInput) => {
      // Simulate API call for the frontend-only version
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            id: Date.now(),
            name: data.name,
            email: data.email,
            message: data.message,
            createdAt: new Date().toISOString(),
          });
        }, 1000);
      });
    },
    onSuccess: () => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#22d3ee', '#ffffff']
      });
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Oh no, something went wrong",
        description: error.message,
      });
    },
  });
}


'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bot, Loader2, Send, User } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { jalaSurakshaAssistant } from '@/ai/flows/jala-suraksha-assistant';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

type Message = {
    role: 'user' | 'assistant';
    content: string;
};

export default function AssistantPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isPending, startTransition] = React.useTransition();
    const { toast } = useToast();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');

        startTransition(async () => {
            try {
                const result = await jalaSurakshaAssistant({ query: input });
                const assistantMessage: Message = { role: 'assistant', content: result.response };
                setMessages(prev => [...prev, assistantMessage]);
            } catch (error) {
                console.error(error);
                toast({
                    title: 'Error',
                    description: 'The assistant could not respond. Please try again.',
                    variant: 'destructive',
                });
                // Remove the user's message if the assistant fails
                setMessages(prev => prev.slice(0, prev.length -1));
            }
        });
    };

    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2">
                    <Bot className="h-6 w-6 text-primary" />
                    Jala Suraksha Assistant
                </CardTitle>
                <CardDescription>Your friendly AI chatbot for all water-related queries.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {messages.length === 0 && !isPending && (
                        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                            <Bot className="h-12 w-12 mb-4" />
                            <p className="text-lg">Welcome!</p>
                            <p>How can I help you today?</p>
                            <p className="text-xs mt-4">e.g., "When will we get water today?" or "I see a pipe leaking."</p>
                        </div>
                    )}

                    {messages.map((message, index) => (
                        <div key={index} className={cn("flex items-start gap-4", message.role === 'user' ? 'justify-end' : '')}>
                             {message.role === 'assistant' && (
                                <Avatar className="h-9 w-9 border">
                                    <div className="bg-primary flex items-center justify-center h-full w-full">
                                        <Bot className="h-5 w-5 text-primary-foreground" />
                                    </div>
                                </Avatar>
                            )}
                            <div className={cn(
                                "max-w-[75%] rounded-lg p-3 text-sm",
                                message.role === 'user' ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-secondary rounded-bl-none'
                            )}>
                                <p className="whitespace-pre-wrap">{message.content}</p>
                            </div>
                             {message.role === 'user' && (
                                <Avatar className="h-9 w-9 border">
                                    <AvatarFallback><User className="h-5 w-5"/></AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    ))}
                    {isPending && (
                        <div className="flex items-start gap-4">
                            <Avatar className="h-9 w-9 border">
                                <div className="bg-primary flex items-center justify-center h-full w-full">
                                    <Bot className="h-5 w-5 text-primary-foreground" />
                                </div>
                            </Avatar>
                            <div className="bg-secondary rounded-lg p-3 text-sm rounded-bl-none">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Thinking...</span>
                                </div>
                            </div>
                        </div>
                    )}
                     <div ref={messagesEndRef} />
                </div>

                <div className="border-t p-4 bg-background">
                    <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask a question or report an issue..."
                            autoComplete="off"
                            disabled={isPending}
                        />
                        <Button type="submit" size="icon" disabled={isPending || !input.trim()}>
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Send</span>
                        </Button>
                    </form>
                </div>
            </CardContent>
        </Card>
    );
}

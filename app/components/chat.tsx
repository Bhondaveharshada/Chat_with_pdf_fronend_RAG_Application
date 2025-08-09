"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import "./chat.css"

interface Doc {
  pageContent?: string;
  metadata?: {
    loc?: {
      pageNumber?: number;
    };
    source?: string;
  };
}
interface IMessage {
  role: "assistant" | "user";
  content?: string;
   documents: Doc[];
}

const ChatComponent: React.FC = () => {
  const [message, setMessage] = React.useState<string>("");
  const [messages, setMessages] = React.useState<IMessage[]>([]);
  const [loading, setLoading] = React.useState(false);

const handleSendChatMessage = async () => {
  if (!message.trim()) return;

  setLoading(true);
  setMessages((prev) => [...prev, { role: "user", content: message, documents: [] }]);

  try {
    const res = await fetch(`https://chatwithpdf-backend-0mw3.onrender.com/query`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question: message }),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: data?.answer || "No response",
        documents: data?.sources || [],
      },
    ]);
  } catch (error) {
    console.error("Error during chat fetch:", error);
  } finally {
  
    setLoading(false);
  }
};


   return (
    <div className="flex flex-col h-screen max-w-6xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-4 text-center">📄 Chat with your PDF</h1>

      <ScrollArea className="flex-1 overflow-y-auto rounded-lg border p-4 space-y-4 bg-gray-50 messages-container">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-[85%] px-4 py-2 rounded-xl ${
              msg.role === "user"
                ? "user-message"
                : "ai-message"
            }`}
          >
             <div className="message-avatar">
      {msg.role === "user" ? "You" : "AI"}
    </div>
            <div className="whitespace-pre-wrap text-white">{msg.content}</div>

           {/* {msg.role === "assistant" && msg.documents.length> 0 && (

              <div className="mt-2 text-xs text-gray-600 border-t pt-2">
                <strong>Sources:</strong>
                <ul className="list-disc ml-4">
                  {msg.documents.map((doc, i) => (
                    <li key={i}>
                      Page {doc.metadata?.loc?.pageNumber} - {doc.metadata?.source ?? "PDF"}
                    </li>
                  ))}
                </ul>
              </div>
            )} */}
          </div>
        ))}
        {loading && (
          <div className="self-start text-gray-500 text-sm italic">Thinking...</div>
        )}
      </ScrollArea>

      <div className="flex gap-3 pt-4">
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something from the PDF..."
          className="flex-1"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSendChatMessage();
            }
          }}
        />
        <Button onClick={handleSendChatMessage} disabled={!message.trim()}>
          Send
        </Button>
      </div>
    </div>
  );
};

export default ChatComponent;

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send } from "lucide-react";

interface ChatMessage {
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      text: "Hello! How can I help you with AGMAT today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = () => {
    if (message.trim() === "") return;

    // Add user message
    const userMessage: ChatMessage = {
      text: message,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setMessage("");

    // Simulate bot response after a delay
    setTimeout(() => {
      const botResponses = [
        "Thank you for your message. Our support team will get back to you soon.",
        "I understand your concern. Could you provide more details?",
        "We're here to help! Let me check that for you.",
        "That's a great question about AGMAT. The system helps track child growth and development.",
        "For technical support, please contact our help desk at support@agmat.gov.in",
        "You can learn more about our features in the documentation section."
      ];

      const randomResponse =
        botResponses[Math.floor(Math.random() * botResponses.length)];

      const botMessage: ChatMessage = {
        text: randomResponse,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={toggleChat}
          className="w-14 h-14 rounded-full shadow-lg bg-black hover:bg-gray-800 transition-colors p-0"
        >
          {isOpen ? (
            <X className="h-6 w-6 text-white" />
          ) : (
            <MessageCircle className="h-6 w-6 text-white" />
          )}
        </Button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 w-80 bg-white rounded-lg shadow-xl z-50 fade-in">
          <div className="bg-black rounded-t-lg p-4 flex justify-between items-center">
            <h3 className="text-white font-medium">Support Chat</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleChat}
              className="h-6 w-6 p-0 text-white hover:bg-gray-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-4 chat-container no-scrollbar h-64 overflow-auto">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex mb-3 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`py-2 px-3 rounded-lg max-w-[80%] ${
                    msg.sender === "user"
                      ? "bg-black text-white"
                      : "bg-neutral-200 text-neutral-800"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-neutral-200 p-3">
            <div className="flex">
              <Input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-grow rounded-r-none focus-visible:ring-1 focus-visible:ring-primary"
              />
              <Button
                onClick={handleSendMessage}
                disabled={message.trim() === ""}
                className="rounded-l-none px-3 bg-black hover:bg-gray-800"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

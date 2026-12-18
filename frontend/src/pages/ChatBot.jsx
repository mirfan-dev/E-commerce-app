import { useSearchParams } from "react-router-dom";
import ChatBotPanel from "../components/ChatBotPanel";

const ChatBot = () => {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get("productId");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">AI Store Assistant</h1>
        <p className="text-sm text-slate-600 mt-1">
          Powered by the store backend assistant endpoint for catalog lookups, cart summaries, and order status.
        </p>
      </div>
      <ChatBotPanel productId={productId} fullPage />
    </div>
  );
};

export default ChatBot;

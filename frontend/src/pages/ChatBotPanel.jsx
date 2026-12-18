import { useContext, useEffect, useRef, useState } from "react";
import { FiCpu, FiSend, FiX } from "react-icons/fi";
import toast from "react-hot-toast";
import UserContext from "../context/user.context";
import { askAiChatBot } from "../services/storefront.service";
import { extractErrorMessage } from "../services/helper.service";

const ChatBotPanel = ({ productId = null, onClose = null, fullPage = false }) => {
  const { isLogin, currentUser } = useContext(UserContext);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: productId
        ? `Hi${currentUser?.name ? ` ${currentUser.name}` : ""}! Ask me anything about this product (specs, price, stock, or recommendations).`
        : `Hi${currentUser?.name ? ` ${currentUser.name}` : ""}! Ask me about products${
            isLogin ? ", your cart, or your order history" : " or our catalog"
          }.`,
    },
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (e) => {
    e?.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setPrompt("");
    setLoading(true);

    try {
      const res = await askAiChatBot(trimmed, productId);
      const reply =
        res?.data ||
        res?.message ||
        "I checked the store catalog, please try asking in another way.";
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch (err) {
      const msg = extractErrorMessage(err, "Assistant is unavailable right now.");
      toast.error(msg);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: `Error: ${msg}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = productId
    ? ["Tell me the price and stock", "Summarize this product"]
    : isLogin
      ? ["What is in my cart?", "Check my recent orders", "How many products are available?"]
      : ["How many products are available?", "What can you help me with?"];

  return (
    <div
      className={`flex flex-col bg-white border border-slate-200 shadow-xl overflow-hidden ${
        fullPage ? "h-[75vh] rounded-2xl" : "w-full sm:w-96 h-[540px] rounded-2xl"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3 bg-indigo-600 text-white">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <FiCpu className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold leading-tight">ElectroHub AI Assistant</h3>
            <p className="text-[11px] text-indigo-100">
              {productId ? "Product Context Active" : isLogin ? "Personalized Cart & Order Sync" : "Guest Store Mode"}
            </p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
            aria-label="Close Chat"
          >
            <FiX className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-wrap ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white rounded-br-sm"
                  : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 text-slate-500 text-xs px-3.5 py-2 rounded-2xl shadow-sm">
              Thinking...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="px-3 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
        {quickPrompts.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => setPrompt(q)}
            className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSend}
        className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask about products, cart, or orders..."
          className="flex-1 px-3 py-2 text-sm bg-slate-100 rounded-xl border border-transparent focus:bg-white focus:border-indigo-500 outline-none"
        />
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="p-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          aria-label="Send Message"
        >
          <FiSend className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default ChatBotPanel;

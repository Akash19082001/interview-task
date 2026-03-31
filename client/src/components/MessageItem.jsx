export default function MessageItem({ message, self }) {
  return (
    <div className={`flex ${self ? "justify-end" : "justify-start"}`}>
      
      <div
        className={`max-w-xs px-4 py-2 rounded-xl text-sm shadow
        ${self
          ? "bg-blue-500 text-white rounded-br-none"
          : "bg-white text-gray-800 rounded-bl-none"
        }`}
      >
        {message.message}
      </div>

    </div>
  );
}
export function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`bg-black text-white px-4 py-2 rounded-lg hover:opacity-80 transition ${className}`}
    >
      {children}
    </button>
  );
}

export function Input({ className = "", ...props }) {
  return (
    <input
      {...props}
      className={`border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-black ${className}`}
    />
  );
}
interface ButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export default function Button({ text, onClick, type = "button" }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="px-6 py-2 bg-blue-700 text-white font-medium rounded hover:bg-blue-800 transition"
    >
      {text}
    </button>
  );
}

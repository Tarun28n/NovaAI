type ButtonProps = {
  text: string;
  primary?: boolean;
};

export default function Button({
  text,
  primary = true,
}: ButtonProps) {
  return (
    <button
      className={`rounded-xl px-8 py-4 font-semibold transition-all duration-300 ${
        primary
          ? "bg-cyan-500 hover:bg-cyan-400 text-white"
          : "border border-gray-600 hover:border-cyan-400 text-white"
      }`}
    >
      {text}
    </button>
  );
}
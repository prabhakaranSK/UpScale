import Link from "next/link";
import clsx from "clsx";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit";
  href?: string;
  variant?: "primary" | "secondary" | "success" | "danger" | "gradient";
  disabled?: boolean;
}

export default function Button({
  text,
  onClick,
  type = "button",
  href,
  variant = "primary",
  disabled = false,
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center
    px-6 py-2.5 rounded-lg font-medium text-sm
    transition-all duration-300 ease-out
    focus:outline-none focus:ring-2 focus:ring-offset-2
    active:scale-95 hover:-translate-y-[1px]
    disabled:opacity-60 disabled:cursor-not-allowed
  `;

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary:
      "bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-400",
    success:
      "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
    danger:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    gradient:
      "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white hover:opacity-90 focus:ring-purple-500",
  };

  const classes = clsx(baseStyles, variants[variant]);

  if (href) {
    return (
      <Link href={href} scroll={true} className={classes}>
        <span className="relative z-10">{text}</span>
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      <span className="relative z-10">{text}</span>
    </button>
  );
}

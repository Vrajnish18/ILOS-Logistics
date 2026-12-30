import Icon from "./Icons";

const BASE_CLASSES =
  "border inline-flex items-center justify-center gap-[9px] rounded-[8px] font-semibold transition-all duration-200 ease-in-out whitespace-nowrap hover:-translate-y-px disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0";

const VARIANT_CLASSES = {
  primary:
    "border-transparent bg-primary text-white hover:bg-[var(--blue-dark)]",
  outline:
    "border-[#d8e0e8] bg-white text-[var(--ink)] hover:border-[#aebdcb] hover:bg-[#f7fafc]",
  ghost:
    "bg-transparent text-[#506176] border-transparent hover:border-[#aebdcb] hover:bg-[#f7fafc]",
  light: "border-transparent bg-white text-[var(--navy)]",
};

const SIZE_CLASSES = {
  md: "px-[15px] py-[10px] text-[15px]",
  sm: "px-[12px] py-[8px] text-[14px]",
  lg: "px-[19px] py-[13px] text-[14px]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
} = {}) {
  return [
    BASE_CLASSES,
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  );
}

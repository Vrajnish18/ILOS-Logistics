
export default function Container({ children, className = "" }) {
  return (
    <div
      className={`w-[95%] max-w-[1440px] mx-auto ${className}`}
    >
      {children}
    </div>
  );
}

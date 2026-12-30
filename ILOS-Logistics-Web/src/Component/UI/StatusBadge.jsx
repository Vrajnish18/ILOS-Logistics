export default function StatusBadge({ status = "Pending" }) {
  const key = String(status).toLowerCase();
  const variantCls =
    key.includes("deliver") ||
    key.includes("active") ||
    key.includes("paid") ||
    key.includes("success") ||
    key.includes("connected")
      ? "bg-[#e8f6f1] text-[#16836e]"
      : key.includes("delay") ||
          key.includes("hold") ||
          key.includes("warning") ||
          key.includes("pending") ||
          key.includes("review")
        ? "bg-[#fff4df] text-[#b67a1b]"
        : key.includes("cancel") ||
            key.includes("fail") ||
            key.includes("offline") ||
            key.includes("critical")
          ? "bg-[#fff0ed] text-[#c85e4e]"
          : "bg-[#edf4fa] text-[#397ba9]";

  return (
    <span
      className={`inline-flex items-center gap-[5px] px-[8px] py-[5px] rounded-[20px] text-[14px] font-semibold whitespace-nowrap ${variantCls}`}
    >
      <i className="w-[5px] h-[5px] rounded-full bg-current" />
      {status}
    </span>
  );
}

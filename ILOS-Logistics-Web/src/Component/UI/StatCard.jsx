import Icon from "./Icons";

const TONE_CLASSES = {
  positive: "text-[#169b86]",
  negative: "text-[#d26d57]",
};

export default function StatCard({
  label,
  value,
  change,
  tone = "positive",
  icon = "Activity",
  compact = false,
}) {
  return (
    <article
      className={`bg-white border border-[#e8edf1] rounded-[10px] px-[18px] py-[17px] shadow-[0_2px_8px_rgba(25,49,75,0.018)] max-[600px]:p-[13px] max-[600px]:min-h-[105px] ${
        compact ? "min-h-[100px]" : "min-h-[116px]"
      }`}
    >
      <div className="flex justify-between items-center text-[#7d8b99] text-[14px]">
        <span>{label}</span>
        <span className="w-[31px] h-[31px] rounded-[8px] bg-[#edf4f9] text-[#3c7fae] grid place-items-center">
          <Icon name={icon} size={18} />
        </span>
      </div>
      <strong
        className={`block font-display font-extrabold text-[#183653] mt-[9px] mb-[5px] tracking-[-0.6px] ${
          compact ? "text-[22px]" : "text-[25px] max-[600px]:text-[22px]"
        }`}
      >
        {value}
      </strong>
      <div
        className={`text-[14px] ${TONE_CLASSES[tone] || "text-[#8c99a6]"}`}
      >
        {change}
      </div>
    </article>
  );
}

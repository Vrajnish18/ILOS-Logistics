import * as Icons from "lucide-react";
export default function Icon({ name = "Circle", size = 18, ...props }) {
  const Component = Icons[name] || Icons.Circle;
  return <Component size={size} strokeWidth={1.8} {...props} />;
}

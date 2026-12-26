import { cn } from "../../lib/utils";

const colors = {
  good: "bg-leaf-100 text-leaf-900",
  waiting: "bg-turmeric-100 text-soil-900",
  bad: "bg-red-100 text-red-900",
};

const kinds = {
  certified: "good",
  pass: "good",
  safe: "good",
  recalled: "bad",
  fail: "bad",
};

const Badge = ({ status, className = "" }) => (
  <span
    className={cn(
      "inline-block rounded px-2 py-0.5 text-sm sm:text-base font-semibold",
      colors[kinds[status.toLowerCase()] || "waiting"],
      className
    )}
  >
    {status}
  </span>
);

export default Badge;

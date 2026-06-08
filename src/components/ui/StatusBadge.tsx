import type { OrderStatus } from "@/types";

const statusStyles: Record<OrderStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  paid: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  cancelled: "bg-gray-100 text-gray-700",
};

const statusLabels: Record<OrderStatus, string> = {
  pending: "Pending",
  paid: "Paid",
  failed: "Failed",
  cancelled: "Cancelled",
};

type Props = { status: string };

export default function StatusBadge({ status }: Props) {
  const s = status as OrderStatus;
  const style = statusStyles[s] ?? "bg-gray-100 text-gray-700";
  const label = statusLabels[s] ?? status;

  return (
    <span className={`badge ${style}`}>{label}</span>
  );
}

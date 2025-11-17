import { Tier } from "@/config/data-types";

export function calculatePrice(
  tier: Tier,
  dataTypePrice: number,
  volume: number
): string | number {
  if (volume > 500000) {
    return "Contact Sales";
  }

  const totalPrice = volume * dataTypePrice;
  return totalPrice;
}

export function formatPrice(price: string | number): string {
  if (typeof price === "string") {
    return price;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

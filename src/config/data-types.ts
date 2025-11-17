export interface DataType {
  label: string;
  value: string;
  price: number;
}

export const dataTypes: DataType[] = [
  { label: "CSV", value: "csv", price: 0.02 },
  { label: "Image", value: "image", price: 0.10 },
  { label: "Video", value: "video", price: 0.25 },
];

export const tiers = ["Turbo", "Refinery", "Gateway", "HiveMind"] as const;
export type Tier = typeof tiers[number];

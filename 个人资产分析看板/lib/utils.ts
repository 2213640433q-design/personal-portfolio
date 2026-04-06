import clsx from "clsx";

export const cn = (...inputs: Array<string | false | null | undefined>) => clsx(inputs);

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 2
  }).format(value);

export const getPercent = (current: number, target: number) => (current / target) * 100;

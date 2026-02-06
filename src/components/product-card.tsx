"use client";

import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Product } from "@/lib/store";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const isLow = product.quantity <= product.minThreshold;
  const isOut = product.quantity === 0;
  const trend = product.trendData;
  const trendUp = trend[trend.length - 1] >= trend[0];

  const chartData = trend.map((value, i) => ({
    day: `D${i + 1}`,
    stock: value,
  }));

  const chartColor = isOut
    ? "#ef4444"
    : isLow
    ? "#f59e0b"
    : trendUp
    ? "#10b981"
    : "#3b82f6";

  return (
    <div className="rounded-xl border border-border/50 bg-card p-4 hover:border-border transition-colors group">
      <div className="flex items-start justify-between mb-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium truncate">{product.name}</p>
          <p className="text-xs text-muted-foreground font-mono">
            {product.sku}
          </p>
        </div>
        <span
          className={`shrink-0 ml-2 text-[10px] font-medium px-2 py-0.5 rounded-full ${
            isOut
              ? "bg-red-500/10 text-red-400"
              : isLow
              ? "bg-amber/10 text-amber"
              : "bg-emerald/10 text-emerald"
          }`}
        >
          {isOut ? "Out" : isLow ? "Low" : "In Stock"}
        </span>
      </div>

      {/* Mini chart */}
      <div className="h-16 -mx-1 mb-3">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`grad-${product.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={chartColor} stopOpacity={0.3} />
                <stop offset="100%" stopColor={chartColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="stock"
              stroke={chartColor}
              strokeWidth={1.5}
              fill={`url(#grad-${product.id})`}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <span className="text-lg font-bold">{product.quantity}</span>
          <span className="text-xs text-muted-foreground ml-1">units</span>
        </div>
        <span className="text-xs text-muted-foreground">
          ${product.price.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

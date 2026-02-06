"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  AlertTriangle,
  Activity,
  Package,
  TrendingUp,
  TrendingDown,
  RotateCcw,
  Bot,
  Sparkles,
  BoxIcon,
} from "lucide-react";
import { useStore } from "@/hooks/use-store";
import { ProductCard } from "./product-card";
import { formatDistanceToNow } from "date-fns";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

export function Dashboard() {
  const {
    products,
    activityLog,
    totalValue,
    totalItems,
    lowStockProducts,
    outOfStockProducts,
    reorderProduct,
  } = useStore();

  const topProducts = products.slice(0, 4);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={item}>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Inventory overview and agent activity
        </p>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card A: Total Value */}
        <motion.div
          variants={item}
          className="col-span-1 md:col-span-2 rounded-xl border border-border/50 bg-card p-6 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald/5 to-transparent" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 rounded-lg bg-emerald/10 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-emerald" />
              </div>
              <span className="text-xs font-medium text-emerald bg-emerald/10 px-2 py-1 rounded-full">
                Live
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Total Inventory Value</p>
            <p className="text-3xl font-bold tracking-tight mt-1">
              ${totalValue.toLocaleString()}
            </p>
            <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Package className="h-3.5 w-3.5" />
                {totalItems} items
              </span>
              <span className="flex items-center gap-1">
                <BoxIcon className="h-3.5 w-3.5" />
                {products.length} products
              </span>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          variants={item}
          className="rounded-xl border border-border/50 bg-card p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="h-9 w-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground">In Stock</p>
          <p className="text-2xl font-bold mt-1">
            {products.filter((p) => p.quantity > p.minThreshold).length}
          </p>
          <p className="text-xs text-muted-foreground mt-1">products healthy</p>
        </motion.div>

        <motion.div
          variants={item}
          className="rounded-xl border border-border/50 bg-card p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="h-9 w-9 rounded-lg bg-red-500/10 flex items-center justify-center">
              <TrendingDown className="h-4 w-4 text-red-500" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Out of Stock</p>
          <p className="text-2xl font-bold mt-1">{outOfStockProducts.length}</p>
          <p className="text-xs text-muted-foreground mt-1">need attention</p>
        </motion.div>
      </div>

      {/* Second Row: Alerts + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Card B: Low Stock Alerts */}
        <motion.div
          variants={item}
          className="lg:col-span-1 rounded-xl border border-border/50 bg-card overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber" />
              <h3 className="text-sm font-medium">Low Stock Alerts</h3>
            </div>
            <span className="text-xs font-medium text-amber bg-amber/10 px-2 py-0.5 rounded-full">
              {lowStockProducts.length + outOfStockProducts.length}
            </span>
          </div>
          <div className="divide-y divide-border/30">
            {[...outOfStockProducts, ...lowStockProducts].slice(0, 5).map((p) => (
              <div
                key={p.id}
                className="px-5 py-3 flex items-center justify-between group hover:bg-secondary/30 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.quantity === 0 ? (
                      <span className="text-red-400">Out of stock</span>
                    ) : (
                      <span className="text-amber">
                        {p.quantity} left (min: {p.minThreshold})
                      </span>
                    )}
                  </p>
                </div>
                <button
                  onClick={() => reorderProduct(p.id)}
                  className="shrink-0 ml-2 text-xs px-2.5 py-1.5 rounded-md border border-border/50 bg-transparent text-muted-foreground hover:text-foreground hover:border-emerald/50 hover:bg-emerald/10 transition-all opacity-0 group-hover:opacity-100"
                >
                  <RotateCcw className="h-3 w-3 inline mr-1" />
                  Reorder
                </button>
              </div>
            ))}
            {lowStockProducts.length + outOfStockProducts.length === 0 && (
              <div className="px-5 py-8 text-center text-sm text-muted-foreground">
                All products are well-stocked
              </div>
            )}
          </div>
        </motion.div>

        {/* Card C: Activity Feed */}
        <motion.div
          variants={item}
          className="lg:col-span-2 rounded-xl border border-border/50 bg-card overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
            <Activity className="h-4 w-4 text-emerald" />
            <h3 className="text-sm font-medium">Agent Activity</h3>
          </div>
          <div className="divide-y divide-border/30 max-h-[300px] overflow-y-auto">
            {activityLog.slice(0, 10).map((log) => (
              <div
                key={log.id}
                className="px-5 py-3 flex items-start gap-3 hover:bg-secondary/30 transition-colors"
              >
                <div
                  className={`mt-0.5 h-7 w-7 rounded-full flex items-center justify-center shrink-0 ${
                    log.type === "add"
                      ? "bg-emerald/10 text-emerald"
                      : log.type === "remove"
                      ? "bg-red-500/10 text-red-400"
                      : log.type === "reorder"
                      ? "bg-blue-500/10 text-blue-400"
                      : log.type === "update" || log.type === "set"
                      ? "bg-purple-500/10 text-purple-400"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {log.type === "info" ? (
                    <Sparkles className="h-3.5 w-3.5" />
                  ) : (
                    <Bot className="h-3.5 w-3.5" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm">{log.message}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {formatDistanceToNow(log.timestamp, { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Product Trend Cards */}
      <motion.div variants={item}>
        <h2 className="text-lg font-semibold tracking-tight mb-4">
          Stock Trends
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

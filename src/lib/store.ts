export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minThreshold: number;
  price: number;
  trendData: number[]; // last 7 days
}

export interface ActivityLog {
  id: string;
  message: string;
  timestamp: Date;
  type: "add" | "remove" | "set" | "update" | "reorder" | "info";
}

export type StoreListener = () => void;

const initialProducts: Product[] = [
  {
    id: "1",
    name: 'MacBook Pro 16"',
    sku: "MBP-16-M3",
    category: "Laptops",
    quantity: 45,
    minThreshold: 10,
    price: 2499,
    trendData: [38, 42, 40, 44, 43, 46, 45],
  },
  {
    id: "2",
    name: "iPhone 16 Pro",
    sku: "IPH-16P-256",
    category: "Phones",
    quantity: 120,
    minThreshold: 25,
    price: 1199,
    trendData: [130, 125, 118, 122, 119, 121, 120],
  },
  {
    id: "3",
    name: "AirPods Pro 3",
    sku: "APP-3-USB",
    category: "Audio",
    quantity: 8,
    minThreshold: 20,
    price: 249,
    trendData: [25, 22, 18, 15, 12, 10, 8],
  },
  {
    id: "4",
    name: "iPad Air M2",
    sku: "IPA-M2-256",
    category: "Tablets",
    quantity: 67,
    minThreshold: 15,
    price: 799,
    trendData: [60, 58, 62, 65, 63, 66, 67],
  },
  {
    id: "5",
    name: "Apple Watch Ultra 3",
    sku: "AWU-3-TIT",
    category: "Wearables",
    quantity: 3,
    minThreshold: 10,
    price: 899,
    trendData: [15, 12, 10, 8, 6, 4, 3],
  },
  {
    id: "6",
    name: "Magic Keyboard",
    sku: "MKB-BT-BLK",
    category: "Accessories",
    quantity: 200,
    minThreshold: 30,
    price: 199,
    trendData: [190, 195, 192, 198, 196, 199, 200],
  },
  {
    id: "7",
    name: "Studio Display",
    sku: "SD-27-5K",
    category: "Displays",
    quantity: 12,
    minThreshold: 5,
    price: 1599,
    trendData: [10, 11, 9, 12, 11, 13, 12],
  },
  {
    id: "8",
    name: "Mac Mini M3",
    sku: "MMI-M3-512",
    category: "Desktops",
    quantity: 34,
    minThreshold: 10,
    price: 699,
    trendData: [28, 30, 32, 31, 33, 35, 34],
  },
  {
    id: "9",
    name: "USB-C Hub Pro",
    sku: "HUB-USB-7P",
    category: "Accessories",
    quantity: 0,
    minThreshold: 15,
    price: 79,
    trendData: [8, 6, 4, 3, 2, 1, 0],
  },
  {
    id: "10",
    name: "MagSafe Charger",
    sku: "MSC-15W",
    category: "Accessories",
    quantity: 5,
    minThreshold: 25,
    price: 39,
    trendData: [30, 25, 20, 15, 10, 7, 5],
  },
];

class InventoryStore {
  private products: Product[] = [...initialProducts];
  private activityLog: ActivityLog[] = [
    {
      id: "init-1",
      message: "Inventory system initialized with 10 products",
      timestamp: new Date(Date.now() - 3600000),
      type: "info",
    },
    {
      id: "init-2",
      message: "Low stock alert: AirPods Pro 3 (8 units)",
      timestamp: new Date(Date.now() - 1800000),
      type: "info",
    },
    {
      id: "init-3",
      message: "Low stock alert: Apple Watch Ultra 3 (3 units)",
      timestamp: new Date(Date.now() - 900000),
      type: "info",
    },
  ];
  private listeners: Set<StoreListener> = new Set();
  private nextId = 11;

  subscribe(listener: StoreListener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  private addLog(message: string, type: ActivityLog["type"]) {
    this.activityLog.unshift({
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      message,
      timestamp: new Date(),
      type,
    });
  }

  getProducts(): Product[] {
    return this.products;
  }

  getActivityLog(): ActivityLog[] {
    return this.activityLog;
  }

  getProduct(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  getTotalValue(): number {
    return this.products.reduce((sum, p) => sum + p.quantity * p.price, 0);
  }

  getTotalItems(): number {
    return this.products.reduce((sum, p) => sum + p.quantity, 0);
  }

  getLowStockProducts(): Product[] {
    return this.products.filter(
      (p) => p.quantity <= p.minThreshold && p.quantity > 0
    );
  }

  getOutOfStockProducts(): Product[] {
    return this.products.filter((p) => p.quantity === 0);
  }

  updateProduct(id: string, updates: Partial<Omit<Product, "id">>) {
    this.products = this.products.map((p) =>
      p.id === id ? { ...p, ...updates } : p
    );
    this.addLog(`Updated product: ${this.getProduct(id)?.name}`, "update");
    this.notify();
  }

  addProduct(product: Omit<Product, "id" | "trendData">) {
    const newProduct: Product = {
      ...product,
      id: String(this.nextId++),
      trendData: Array(7).fill(product.quantity),
    };
    this.products.push(newProduct);
    this.addLog(`Added new product: ${product.name}`, "add");
    this.notify();
    return newProduct;
  }

  deleteProducts(ids: string[]) {
    const names = this.products
      .filter((p) => ids.includes(p.id))
      .map((p) => p.name);
    this.products = this.products.filter((p) => !ids.includes(p.id));
    this.addLog(`Deleted ${names.length} product(s): ${names.join(", ")}`, "remove");
    this.notify();
  }

  reorderProduct(id: string) {
    const product = this.getProduct(id);
    if (product) {
      const reorderQty = product.minThreshold * 3;
      this.products = this.products.map((p) =>
        p.id === id
          ? {
              ...p,
              quantity: p.quantity + reorderQty,
              trendData: [...p.trendData.slice(1), p.quantity + reorderQty],
            }
          : p
      );
      this.addLog(
        `Reordered ${reorderQty} units of ${product.name}`,
        "reorder"
      );
      this.notify();
    }
  }

  // Agent command processor
  processCommand(input: string): string {
    const trimmed = input.trim().toLowerCase();

    // Pattern: add <quantity> <item>
    const addMatch = trimmed.match(
      /^add\s+(\d+)\s+(.+?)(?:\s+at\s+\$?([\d.]+))?$/i
    );
    if (addMatch) {
      const qty = parseInt(addMatch[1]);
      const itemName = addMatch[2].trim();
      const price = addMatch[3] ? parseFloat(addMatch[3]) : undefined;

      // Find existing product by fuzzy name match
      const existing = this.products.find((p) =>
        p.name.toLowerCase().includes(itemName.toLowerCase()) ||
        itemName.toLowerCase().includes(p.name.toLowerCase())
      );

      if (existing) {
        const newQty = existing.quantity + qty;
        this.products = this.products.map((p) =>
          p.id === existing.id
            ? {
                ...p,
                quantity: newQty,
                trendData: [...p.trendData.slice(1), newQty],
              }
            : p
        );
        this.addLog(
          `Agent added ${qty} units to ${existing.name} (now ${newQty})`,
          "add"
        );
        this.notify();
        return `Added ${qty} units to "${existing.name}". Stock is now ${newQty}.`;
      } else {
        // Create new product
        const newProduct = this.addProduct({
          name: itemName.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
          sku: `SKU-${Date.now().toString(36).toUpperCase()}`,
          category: "Uncategorized",
          quantity: qty,
          minThreshold: Math.max(5, Math.floor(qty * 0.2)),
          price: price || 0,
        });
        return `Created new product "${newProduct.name}" with ${qty} units.`;
      }
    }

    // Pattern: remove <quantity> <item>
    const removeMatch = trimmed.match(/^remove\s+(\d+)\s+(.+)$/i);
    if (removeMatch) {
      const qty = parseInt(removeMatch[1]);
      const itemName = removeMatch[2].trim();
      const existing = this.products.find((p) =>
        p.name.toLowerCase().includes(itemName.toLowerCase())
      );
      if (existing) {
        const newQty = Math.max(0, existing.quantity - qty);
        this.products = this.products.map((p) =>
          p.id === existing.id
            ? {
                ...p,
                quantity: newQty,
                trendData: [...p.trendData.slice(1), newQty],
              }
            : p
        );
        this.addLog(
          `Agent removed ${qty} units from ${existing.name} (now ${newQty})`,
          "remove"
        );
        this.notify();
        return `Removed ${qty} units from "${existing.name}". Stock is now ${newQty}.`;
      }
      return `Product "${itemName}" not found.`;
    }

    // Pattern: set <item> to <quantity>
    const setMatch = trimmed.match(/^set\s+(.+?)\s+to\s+(\d+)$/i);
    if (setMatch) {
      const itemName = setMatch[1].trim();
      const qty = parseInt(setMatch[2]);
      const existing = this.products.find((p) =>
        p.name.toLowerCase().includes(itemName.toLowerCase())
      );
      if (existing) {
        this.products = this.products.map((p) =>
          p.id === existing.id
            ? {
                ...p,
                quantity: qty,
                trendData: [...p.trendData.slice(1), qty],
              }
            : p
        );
        this.addLog(
          `Agent set ${existing.name} stock to ${qty}`,
          "set"
        );
        this.notify();
        return `Set "${existing.name}" stock to ${qty}.`;
      }
      return `Product "${itemName}" not found.`;
    }

    // Pattern: update <item> price to <price>
    const priceMatch = trimmed.match(
      /^update\s+(.+?)\s+price\s+to\s+\$?([\d.]+)$/i
    );
    if (priceMatch) {
      const itemName = priceMatch[1].trim();
      const price = parseFloat(priceMatch[2]);
      const existing = this.products.find((p) =>
        p.name.toLowerCase().includes(itemName.toLowerCase())
      );
      if (existing) {
        this.products = this.products.map((p) =>
          p.id === existing.id ? { ...p, price } : p
        );
        this.addLog(
          `Agent updated ${existing.name} price to $${price}`,
          "update"
        );
        this.notify();
        return `Updated "${existing.name}" price to $${price.toFixed(2)}.`;
      }
      return `Product "${itemName}" not found.`;
    }

    // Pattern: reorder <item>
    const reorderMatch = trimmed.match(/^reorder\s+(.+)$/i);
    if (reorderMatch) {
      const itemName = reorderMatch[1].trim();
      const existing = this.products.find((p) =>
        p.name.toLowerCase().includes(itemName.toLowerCase())
      );
      if (existing) {
        this.reorderProduct(existing.id);
        return `Reorder placed for "${existing.name}".`;
      }
      return `Product "${itemName}" not found.`;
    }

    // Pattern: status / summary
    if (
      trimmed === "status" ||
      trimmed === "summary" ||
      trimmed === "overview"
    ) {
      const total = this.getTotalItems();
      const value = this.getTotalValue();
      const low = this.getLowStockProducts().length;
      const out = this.getOutOfStockProducts().length;
      return `Inventory: ${total} items | Value: $${value.toLocaleString()} | ${low} low stock | ${out} out of stock`;
    }

    return `Unknown command. Try: "add 20 MacBooks", "remove 5 iPhones", "set iPad to 50", "update keyboard price to 199", "reorder airpods", or "status"`;
  }
}

export const store = new InventoryStore();

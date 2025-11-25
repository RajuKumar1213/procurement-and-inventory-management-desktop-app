import React, { useState } from "react";
import { ArrowDownCircle, ArrowUpCircle } from "lucide-react";
import {
  inventoryTransactions,
  InventoryTransaction,
} from "../data/inventoryTransactions";
import { products } from "../data/products";
import { DataTable } from "../components/ui/DataTable";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import { Textarea } from "../components/ui/Textarea";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

export const Inventory: React.FC = () => {
  const [transactionType, setTransactionType] = useState<
    "stock-in" | "stock-out"
  >("stock-in");

  const columns = [
    {
      key: "date",
      header: "Date",
      sortable: true,
      render: (tx: InventoryTransaction) =>
        new Date(tx.date).toLocaleDateString(),
    },
    { key: "productName", header: "Product", sortable: true },
    {
      key: "type",
      header: "Type",
      render: (tx: InventoryTransaction) => (
        <Badge variant={tx.type === "stock-in" ? "success" : "warning"}>
          {tx.type}
        </Badge>
      ),
    },
    {
      key: "quantity",
      header: "Quantity",
      sortable: true,
      render: (tx: InventoryTransaction) => (
        <span
          className={
            tx.type === "stock-in" ? "text-success-600" : "text-warning-600"
          }
        >
          {tx.type === "stock-in" ? "+" : "-"}
          {tx.quantity}
        </span>
      ),
    },
    { key: "reference", header: "Reference", sortable: true },
    { key: "performedBy", header: "Performed By" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Inventory Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track and manage your stock movements
        </p>
      </div>

      {/* Stock In/Out Forms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stock-In Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-success-100 dark:bg-success-900/30">
              <ArrowDownCircle size={24} className="text-success-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Stock-In
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Receive inventory items
              </p>
            </div>
          </div>
          <form className="space-y-4">
            <Select
              label="Product"
              options={products.map((p) => ({
                value: p.id,
                label: `${p.name} (${p.sku})`,
              }))}
              required
            />
            <Input type="number" label="Quantity" placeholder="0" required />
            <Input label="Reference" placeholder="PO-2024-XXX" required />
            <Textarea
              label="Notes"
              placeholder="Additional information..."
              rows={3}
            />
            <Button type="submit" variant="success" className="w-full">
              Record Stock-In
            </Button>
          </form>
        </div>

        {/* Stock-Out Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-warning-100 dark:bg-warning-900/30">
              <ArrowUpCircle size={24} className="text-warning-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Stock-Out
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Issue inventory items
              </p>
            </div>
          </div>
          <form className="space-y-4">
            <Select
              label="Product"
              options={products.map((p) => ({
                value: p.id,
                label: `${p.name} (${p.sku}) - Stock: ${p.stockQuantity}`,
              }))}
              required
            />
            <Input type="number" label="Quantity" placeholder="0" required />
            <Input
              label="Reference"
              placeholder="SO-XXX or Department"
              required
            />
            <Textarea
              label="Notes"
              placeholder="Additional information..."
              rows={3}
            />
            <Button type="submit" className="w-full">
              Record Stock-Out
            </Button>
          </form>
        </div>
      </div>

      {/* Transaction History */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Transaction History
        </h3>
        <DataTable
          data={inventoryTransactions}
          columns={columns}
          searchPlaceholder="Search transactions by product, reference..."
        />
      </div>
    </div>
  );
};

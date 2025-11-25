import React, { useState } from "react";
import { Plus, Eye } from "lucide-react";
import { purchaseOrders, PurchaseOrder } from "../data/purchaseOrders";
import { vendors } from "../data/vendors";
import { products } from "../data/products";
import { DataTable } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Select } from "../components/ui/Select";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";

export const PurchaseOrders: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingPO, setViewingPO] = useState<PurchaseOrder | null>(null);

  const columns = [
    { key: "poNumber", header: "PO Number", sortable: true },
    { key: "vendor", header: "Vendor", sortable: true },
    {
      key: "date",
      header: "Date",
      sortable: true,
      render: (po: PurchaseOrder) => new Date(po.date).toLocaleDateString(),
    },
    {
      key: "expectedDelivery",
      header: "Expected Delivery",
      render: (po: PurchaseOrder) =>
        new Date(po.expectedDelivery).toLocaleDateString(),
    },
    {
      key: "totalAmount",
      header: "Total Amount",
      sortable: true,
      render: (po: PurchaseOrder) =>
        `$${po.totalAmount.toLocaleString("en-US", {
          minimumFractionDigits: 2,
        })}`,
    },
    {
      key: "status",
      header: "Status",
      render: (po: PurchaseOrder) => {
        const variants: Record<
          string,
          "info" | "warning" | "success" | "default" | "danger"
        > = {
          draft: "default",
          pending: "warning",
          approved: "info",
          received: "success",
          cancelled: "danger",
        };
        return <Badge variant={variants[po.status]}>{po.status}</Badge>;
      },
    },
    {
      key: "actions",
      header: "Actions",
      render: (po: PurchaseOrder) => (
        <Button size="sm" variant="ghost" onClick={() => setViewingPO(po)}>
          <Eye size={16} />
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Purchase Orders
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your procurement requests
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={20} className="mr-2" />
          Create PO
        </Button>
      </div>

      {/* Data Table */}
      <DataTable
        data={purchaseOrders}
        columns={columns}
        searchPlaceholder="Search purchase orders by PO number, vendor..."
      />

      {/* Create PO Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Purchase Order"
        size="xl"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Vendor"
              options={vendors.map((v) => ({
                value: v.id,
                label: v.name,
              }))}
              required
            />
            <Input type="date" label="Expected Delivery" required />
          </div>
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Items
            </label>
            <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-4 space-y-3">
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-6">
                  <Select
                    label="Product"
                    options={products.map((p) => ({
                      value: p.id,
                      label: `${p.name} (${p.sku})`,
                    }))}
                  />
                </div>
                <div className="col-span-2">
                  <Input type="number" label="Quantity" placeholder="0" />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    label="Unit Price"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
                <div className="col-span-2 flex items-end">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="w-full"
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">
                  Subtotal:
                </span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  $0.00
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">
                  Tax (10%):
                </span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  $0.00
                </span>
              </div>
              <div className="flex justify-between text-lg font-semibold border-t border-gray-200 dark:border-gray-700 pt-2">
                <span>Total:</span>
                <span className="text-primary-600">$0.00</span>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create PO
            </Button>
          </div>
        </form>
      </Modal>

      {/* View PO Modal */}
      {viewingPO && (
        <Modal
          isOpen={!!viewingPO}
          onClose={() => setViewingPO(null)}
          title={`Purchase Order ${viewingPO.poNumber}`}
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600 dark:text-gray-400">Vendor</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {viewingPO.vendor}
                </p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400">Status</p>
                <div className="mt-1">
                  <Badge
                    variant={
                      viewingPO.status === "received" ? "success" : "warning"
                    }
                  >
                    {viewingPO.status}
                  </Badge>
                </div>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400">Order Date</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {new Date(viewingPO.date).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400">
                  Expected Delivery
                </p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {new Date(viewingPO.expectedDelivery).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                Items
              </h4>
              <div className="space-y-2">
                {viewingPO.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-sm"
                  >
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">
                        {item.productName}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400">
                        Qty: {item.quantity} × ${item.unitPrice.toFixed(2)}
                      </p>
                    </div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      ${item.total.toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">
                  Subtotal:
                </span>
                <span className="font-medium">
                  ${viewingPO.subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Tax:</span>
                <span className="font-medium">${viewingPO.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold border-t border-gray-200 dark:border-gray-700 pt-2">
                <span>Total:</span>
                <span className="text-primary-600">
                  ${viewingPO.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

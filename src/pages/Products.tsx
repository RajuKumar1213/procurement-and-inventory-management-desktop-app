import React, { useState, useMemo } from "react";
import { Plus, Edit, Filter } from "lucide-react";
import { products, Product } from "../data/products";
import { DataTable } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import { Badge } from "../components/ui/Badge";

export const Products: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        categoryFilter === "all" || product.category === categoryFilter;
      const matchesStatus =
        statusFilter === "all" || product.status === statusFilter;
      return matchesCategory && matchesStatus;
    });
  }, [categoryFilter, statusFilter]);

  const columns = [
    { key: "sku", header: "SKU", sortable: true },
    { key: "name", header: "Product Name", sortable: true },
    { key: "category", header: "Category", sortable: true },
    {
      key: "price",
      header: "Price",
      sortable: true,
      render: (product: Product) => `$${product.price.toFixed(2)}`,
    },
    {
      key: "stockQuantity",
      header: "Stock",
      sortable: true,
      render: (product: Product) => (
        <span className="font-medium">
          {product.stockQuantity} {product.unit}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (product: Product) => {
        const variants: Record<string, "success" | "warning" | "danger"> = {
          "in-stock": "success",
          "low-stock": "warning",
          "out-of-stock": "danger",
        };
        return (
          <Badge variant={variants[product.status]}>{product.status}</Badge>
        );
      },
    },
    {
      key: "actions",
      header: "Actions",
      render: (product: Product) => (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setEditingProduct(product);
            setIsModalOpen(true);
          }}
        >
          <Edit size={16} />
        </Button>
      ),
    },
  ];

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const categories = [
    "all",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Products
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your product catalog
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={20} className="mr-2" />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-soft border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <Filter size={20} className="text-gray-400" />
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Category"
              options={categories.map((cat) => ({
                value: cat,
                label: cat === "all" ? "All Categories" : cat,
              }))}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            />
            <Select
              label="Stock Status"
              options={[
                { value: "all", label: "All Status" },
                { value: "in-stock", label: "In Stock" },
                { value: "low-stock", label: "Low Stock" },
                { value: "out-of-stock", label: "Out of Stock" },
              ]}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        data={filteredProducts}
        columns={columns}
        searchPlaceholder="Search products by name, SKU, category..."
      />

      {/* Add/Edit Product Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingProduct ? "Edit Product" : "Add New Product"}
        size="xl"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="SKU"
              placeholder="SKU-001"
              defaultValue={editingProduct?.sku}
              required
            />
            <Input
              label="Product Name"
              placeholder="Product Name"
              defaultValue={editingProduct?.name}
              required
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Select
              label="Category"
              options={[
                { value: "Electronics", label: "Electronics" },
                { value: "Furniture", label: "Furniture" },
                { value: "Supplies", label: "Supplies" },
                { value: "Safety", label: "Safety" },
                { value: "Tools", label: "Tools" },
                { value: "Chemicals", label: "Chemicals" },
                { value: "Packaging", label: "Packaging" },
                { value: "Raw Materials", label: "Raw Materials" },
              ]}
              defaultValue={editingProduct?.category}
              required
            />
            <Input
              type="number"
              label="Price ($)"
              placeholder="0.00"
              defaultValue={editingProduct?.price}
              step="0.01"
              required
            />
            <Select
              label="Unit"
              options={[
                { value: "PC", label: "PC (Piece)" },
                { value: "BOX", label: "BOX" },
                { value: "REAM", label: "REAM" },
                { value: "SET", label: "SET" },
                { value: "GALLON", label: "GALLON" },
                { value: "LITER", label: "LITER" },
                { value: "METER", label: "METER" },
                { value: "ROLL", label: "ROLL" },
                { value: "PAIR", label: "PAIR" },
                { value: "PACK", label: "PACK" },
                { value: "SHEET", label: "SHEET" },
              ]}
              defaultValue={editingProduct?.unit}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              type="number"
              label="Stock Quantity"
              placeholder="0"
              defaultValue={editingProduct?.stockQuantity}
              required
            />
            <Input
              type="number"
              label="Reorder Level"
              placeholder="0"
              defaultValue={editingProduct?.reorderLevel}
              required
            />
          </div>
          <Input
            label="Supplier"
            placeholder="Supplier Name"
            defaultValue={editingProduct?.supplier}
            required
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={handleCloseModal}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingProduct ? "Update" : "Add"} Product
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

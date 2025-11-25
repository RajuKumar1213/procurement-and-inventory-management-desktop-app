import React, { useState } from "react";
import { Plus, Edit, Mail, Phone } from "lucide-react";
import { vendors, Vendor } from "../data/vendors";
import { DataTable } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import { Badge } from "../components/ui/Badge";

export const Vendors: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);

  const columns = [
    { key: "id", header: "ID", sortable: true },
    { key: "name", header: "Vendor Name", sortable: true },
    {
      key: "contact",
      header: "Contact",
      render: (vendor: Vendor) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <Mail size={14} className="text-gray-400" />
            <span>{vendor.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Phone size={14} className="text-gray-400" />
            <span>{vendor.phone}</span>
          </div>
        </div>
      ),
    },
    { key: "category", header: "Category", sortable: true },
    {
      key: "rating",
      header: "Rating",
      render: (vendor: Vendor) => (
        <div className="flex items-center gap-1">
          <span className="text-warning-500">★</span>
          <span className="font-medium">{vendor.rating}</span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (vendor: Vendor) => (
        <Badge variant={vendor.status === "active" ? "success" : "default"}>
          {vendor.status}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (vendor: Vendor) => (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setEditingVendor(vendor);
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
    setEditingVendor(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Vendors
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your supplier relationships
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={20} className="mr-2" />
          Add Vendor
        </Button>
      </div>

      {/* Data Table */}
      <DataTable
        data={vendors}
        columns={columns}
        searchPlaceholder="Search vendors by name, email, category..."
      />

      {/* Add/Edit Vendor Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingVendor ? "Edit Vendor" : "Add New Vendor"}
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Vendor Name"
              placeholder="Company Name"
              defaultValue={editingVendor?.name}
              required
            />
            <Input
              label="Contact Person"
              placeholder="John Doe"
              defaultValue={editingVendor?.contactPerson}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              type="email"
              label="Email"
              placeholder="vendor@example.com"
              defaultValue={editingVendor?.email}
              required
            />
            <Input
              type="tel"
              label="Phone"
              placeholder="+1-555-0100"
              defaultValue={editingVendor?.phone}
              required
            />
          </div>
          <Input
            label="Address"
            placeholder="123 Street, City, State"
            defaultValue={editingVendor?.address}
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Category"
              options={[
                { value: "Electronics", label: "Electronics" },
                { value: "Hardware", label: "Hardware" },
                { value: "Office Supplies", label: "Office Supplies" },
                { value: "Industrial", label: "Industrial" },
                { value: "Packaging", label: "Packaging" },
                { value: "Raw Materials", label: "Raw Materials" },
                { value: "Logistics", label: "Logistics" },
                { value: "Tools", label: "Tools" },
                { value: "Chemicals", label: "Chemicals" },
              ]}
              defaultValue={editingVendor?.category}
              required
            />
            <Select
              label="Status"
              options={[
                { value: "active", label: "Active" },
                { value: "inactive", label: "Inactive" },
              ]}
              defaultValue={editingVendor?.status}
              required
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={handleCloseModal}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingVendor ? "Update" : "Add"} Vendor
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

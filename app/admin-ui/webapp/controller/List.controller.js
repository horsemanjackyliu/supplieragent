sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, MessageBox, MessageToast, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("supplier.admin.ui.controller.List", {

        onInit: function () {},

        onCreatePress: function () {
            this.getOwnerComponent().getRouter().navTo("create");
        },

        onItemPress: function (oEvent) {
            const item = oEvent.getSource();
            const ctx = item.getBindingContext();
            const id = encodeURIComponent(ctx.getProperty("ID"));
            this.getOwnerComponent().getRouter().navTo("detail", { id });
        },

        onSelectionChange: function (oEvent) {
            const item = oEvent.getParameter("listItem");
            const ctx = item.getBindingContext();
            const id = encodeURIComponent(ctx.getProperty("ID"));
            this.getOwnerComponent().getRouter().navTo("detail", { id });
        },

        onDeletePress: function (oEvent) {
            const ctx = oEvent.getSource().getBindingContext();
            const userId = ctx.getProperty("userId");

            MessageBox.confirm(`Delete mapping for user "${userId}"?`, {
                onClose: (action) => {
                    if (action === MessageBox.Action.OK) {
                        ctx.delete("$auto").then(() => {
                            MessageToast.show("Mapping deleted.");
                        }).catch(err => {
                            MessageBox.error("Delete failed: " + err.message);
                        });
                    }
                }
            });
        },

        onSearch: function (oEvent) {
            const query = oEvent.getParameter("query");
            const table = this.byId("userSupplierTable");
            const binding = table.getBinding("items");

            if (!query) {
                binding.filter([]);
                return;
            }

            binding.filter([
                new Filter({
                    filters: [
                        new Filter("userId", FilterOperator.Contains, query),
                        new Filter("supplierCode", FilterOperator.Contains, query)
                    ],
                    and: false
                })
            ]);
        }
    });
});

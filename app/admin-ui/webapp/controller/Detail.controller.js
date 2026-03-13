sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageBox, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("supplier.admin.ui.controller.Detail", {

        onInit: function () {
            this._viewModel = new JSONModel({ pageTitle: "Create Mapping", hasChanges: false });
            this.getView().setModel(this._viewModel, "viewModel");

            const router = this.getOwnerComponent().getRouter();
            router.getRoute("detail").attachPatternMatched(this._onDetailMatched, this);
            router.getRoute("create").attachPatternMatched(this._onCreateMatched, this);
        },

        _onDetailMatched: function (oEvent) {
            const id = decodeURIComponent(oEvent.getParameter("arguments").id);
            this._viewModel.setProperty("/pageTitle", "Edit Mapping");
            this._viewModel.setProperty("/hasChanges", false);
            this.getView().bindObject({
                path: `/UserSupplier(${id})`,
                events: {
                    requestFailed: () => MessageBox.error("Failed to load record.")
                }
            });
        },

        _onCreateMatched: function () {
            this._viewModel.setProperty("/pageTitle", "Create Mapping");
            this._viewModel.setProperty("/hasChanges", true);

            // Create a new transient context
            const model = this.getView().getModel();
            const listBinding = model.bindList("/UserSupplier");
            this._newCtx = listBinding.create({ userId: "", supplierCode: "", contactEmail: "" });
            this.getView().setBindingContext(this._newCtx);
        },

        onFieldChange: function () {
            this._viewModel.setProperty("/hasChanges", true);
        },

        onSave: function () {
            const model = this.getView().getModel();

            // Basic validation
            const userId = this.byId("userId").getValue().trim();
            const supplierCode = this.byId("supplierCode").getValue().trim();
            const contactEmail = this.byId("contactEmail").getValue().trim();

            if (!userId || !supplierCode || !contactEmail) {
                MessageBox.warning("All fields are required.");
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
                MessageBox.warning("Please enter a valid email address.");
                return;
            }

            model.submitBatch("$auto").then(() => {
                MessageToast.show("Saved successfully.");
                this._viewModel.setProperty("/hasChanges", false);
                this.onNavBack();
            }).catch(err => {
                MessageBox.error("Save failed: " + err.message);
            });
        },

        onNavBack: function () {
            // Discard pending changes before navigating back
            const model = this.getView().getModel();
            if (model.hasPendingChanges()) {
                model.resetChanges();
            }
            this.getOwnerComponent().getRouter().navTo("list");
        }
    });
});

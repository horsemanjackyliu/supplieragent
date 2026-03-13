sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
    "use strict";

    return UIComponent.extend("supplier.agent.ui.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            // App state model
            this.setModel(new JSONModel({
                messages: [],
                busy: false,
                invoiceFileName: ""
            }), "appModel");

            this.getRouter().initialize();
        }
    });
});

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
       onInit: function () {
            var oModel = new JSONModel("../model/data.json" );
            this.getView().setModel(oModel);
        },

        onSelectEmployee: function (oEvent) {
            var oSelectedItem = oEvent.getParameter("listItem");
            var oContext = oSelectedItem.getBindingContext().getPath();
            var oPanel = this.byId("empDetailsPanel");
            this.byId("empDetailsPanel").bindElement(oContext);
            oPanel.setVisible(true);
        }
    });
});
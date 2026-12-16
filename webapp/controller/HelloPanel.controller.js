sap.ui.define(["sap/m/MessageToast", "sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/ui/model/resource/ResourceModel", "sap/base/i18n/ResourceBundle", "sap/m/Dialog"], function (MessageToast, Controller, JSONModel, ResourceModel, ResourceBundle,Dialog) {
	"use strict";

	const HelloPanel = Controller.extend("ui5project.controller.HelloPanel", {
		onShowHello() {
			// read msg from i18n model
			const recipient = this.getView()?.getModel()?.getProperty("/recipient/name");
			const resourceBundle = this.getView()?.getModel("i18n")?.getResourceBundle();
			const msg = resourceBundle.getText("helloMsg", [recipient]);
			// show message
			MessageToast.show(msg);
		},
        async onOpenDialog() {
			this.dialog ??= await this.loadFragment({
				name: "ui5project.view.HelloDialog"
			});
			this.dialog.open();
		},
        onCloseDialog() {
			this.byId("helloDialog")?.close();
		}

	});
	;
	return HelloPanel;
});
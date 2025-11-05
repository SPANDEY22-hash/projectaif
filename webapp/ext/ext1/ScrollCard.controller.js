(function () {
    "use strict";
	let filterset;
    /* controller for custom card  */
    // Controller : https://ui5.sap.com/#/topic/121b8e6337d147af9819129e428f1f75
    // controller class name can be like app.ovp.ext.customList.CustomList where app.ovp can be replaced with your application namespace
    sap.ui.define(["sap/ovp/cards/generic/Card.controller",					
				   "sap/ui/core/format/NumberFormat"], function(CardController,NumberFormat) {
        return    {		
            onInit: function () {				
				debugger			
				var oTab = this.getView().byId("idFOAgeing");				
			this.getView().byId("idFOAgeing").getBindingInfo("items").template.setType("Active");				
				this.GloabalEventBus = sap.ui.getCore().getEventBus();
this.GloabalEventBus.subscribe("OVPGlobalfilter", "OVPGlobalFilterSeacrhfired", this.onGlobalfilterApply.bind(this));
			},
   onGlobalfilterApply: function (sChannelID, sEventName, aFilters) {
	debugger
	var oModel = this.getView().getModel();
	var sEntitySet = "/" + "xBPCFNxACDOC_ERR_CDS1";
	var oSelect = [];
            oSelect.push = "interfaceName";
            oSelect.push = "AgeingAmount30";
            oSelect.push = "AgeingAmount60";
            oSelect.push = "AgeingAmount90";
			// let obj = aFilters[0].aFilters[2].aFilters[0].sPath;
			// let obj = aFilters[0].aFilters.find(o=>o.aFilters.sPath==='CompanyCode');
			var obj = 'N';
			for (var i = 0; i < aFilters[0].aFilters.length; i++) { 
			if (aFilters[0].aFilters[i].aFilters[0].sPath==='CompanyCode'){
			obj = 'CompanyCode'
			}
			 }
			if(obj==='CompanyCode'){
			filterset = 'Y';
			}else{
		    filterset = 'N';		
			}
	var oParamater = {
		urlParameters: {
			"$select": oSelect
			},
		filters: aFilters, 
		success: this._onSuccess.bind(this)
		};
	oModel.read(sEntitySet, oParamater);
	}, 
   onAfterRendering: function () {
			
			var oModel = this.getView().getModel("mainModel");
			var sEntitySet = "/" + "xBPCFNxACDOC_ERR_CDS1";
            var oSelect = [];
            oSelect.push = "interfaceName";
            oSelect.push = "AgeingAmount30";
            oSelect.push = "AgeingAmount60";
            oSelect.push = "AgeingAmount90";
			var oParamater = {
			// 	urlParameters: {
			// 		// "$select": this.selectFields
            //         "$select": oSelect
			// 	},
			// 	// filters: this.aFilter,
				success: this._onSuccess.bind(this)
			};
			oModel.read(sEntitySet, oParamater);
            // debugger;
            // oModel.read(sEntitySet);
		},
			_onSuccess: function (data) {
                 debugger;
		
			var oModel = new sap.ui.model.json.JSONModel();
            oModel.setData({
                "rows":data.results
            })
			this.getView().setModel(oModel, "AIFModel");
            
		},
         formatAmount: function (fAmount) {
                if (fAmount === null || fAmount === undefined) {
                    return ""; // Handle null or undefined values
                }

                var oCurrencyFormat = NumberFormat.getCurrencyInstance({
                    showMeasure: false, // Set to true if you want to display the currency symbol
                    minFractionDigits: 0, // Minimum decimal places
                    maxFractionDigits: 0, // Maximum decimal places
                    groupingEnabled: true, // Enable thousand separator
					type: "sap.ui.model.type.float"										

                    // You can also specify decimalSeparator and groupingSeparator if needed
                });
                return oCurrencyFormat.format(fAmount);
            },
				navigateItem1:function(oEvent){
			debugger;			
				var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
			// get the initial app state
			var oAppState = oCrossAppNavigator.createEmptyAppState(this.getOwnerComponent());
			// Build the Filter data
			var oObjectData = oEvent.getParameter("listItem").getBindingContext("AIFModel").getObject();
			if (oObjectData) {
				// var aFilter = this.aFilter;
				var aFilter = [];
				var filterway;
				
				filterway = oObjectData.CompanyCode;
				
				//Status
				aFilter.push(new sap.ui.model.Filter("CompanyCode",
					sap.ui.model.FilterOperator.EQ,
					filterway));
			  // Interface name
			  	
			// set the app state 			
			oAppState.setData({
				"customFilter": aFilter
			}); // object of values needed to be restored
			oAppState.save();
			// change the hash 
			var oHashChanger = sap.ui.core.routing.HashChanger.getInstance();
			var sOldHash = oHashChanger.getHash();
			var sNewHash = sOldHash + "?" + "sap-iapp-state=" + oAppState.getKey();
			oHashChanger.replaceHash(sNewHash);

			var hash = (oCrossAppNavigator && oCrossAppNavigator.hrefForExternal({
				target: {
					semanticObject: "#bpcfn_ageing",
					action: "Display"
				},
				params:{				
				CompanyCode:	filterway,						
				preferredMode : "edit"
				},
				appStateKey: oAppState.getKey()
			}));
			oCrossAppNavigator.toExternal({
				target: {
					shellHash: hash
				}
			});

			}
		},
		_onNavigationbyCardHeader: function (oEvent) {
			debugger;
			var oComponent = this.getParent().getParent().getParent().getParent().getComponentData().appComponent;
			//  get the cross app navigation service
			var oCrossAppNavigator = sap.ushell.Container.getService("CrossApplicationNavigation");
			// get the initial app state
			var oAppState = oCrossAppNavigator.createEmptyAppState(oComponent);
			// get the filter freom the controller instance
			var aFilter = this.getParent().getParent().getParent().getController().aFilter;
			oAppState.setData({
				"customFilter": aFilter
			}); // object of values needed to be restored
			oAppState.save();
			// change the hash 
			var oHashChanger = sap.ui.core.routing.HashChanger.getInstance();
			var sOldHash = oHashChanger.getHash();
			var sNewHash = sOldHash + "?" + "sap-iapp-state=" + oAppState.getKey();
			oHashChanger.replaceHash(sNewHash);
			// semantic object and action details
			var sSemanticObject = this.getParent().getParent().getParent().getController().sSemanticObject;
			var sAction = this.getParent().getParent().getParent().getController().sAction;

			var hash = (oCrossAppNavigator && oCrossAppNavigator.hrefForExternal({
				target: {
					semanticObject: sSemanticObject,
					action: sAction
				},
				appStateKey: oAppState.getKey()
			}));

			oCrossAppNavigator.toExternal({
				target: {
					shellHash: hash
				}
			});
		},


          
        };
    });
})();
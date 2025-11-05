(function () {
    "use strict";
	let filterset;
    /* controller for custom card  */
    // Controller : https://ui5.sap.com/#/topic/121b8e6337d147af9819129e428f1f75
    // controller class name can be like app.ovp.ext.customList.CustomList where app.ovp can be replaced with your application namespace
    sap.ui.define([
				   "sap/ui/core/format/NumberFormat"
	], function(NumberFormat) {
        return    {
			navigateItem:function(oEvent){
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
				if (oObjectData.Color === 'Error'){
				filterway = 'E';
				};
				if (oObjectData.Color === 'Success'){
				filterway = 'S';
				};
				if (oObjectData.Color === 'Canceled'){
				filterway = 'C';
				};
				//CompanyCode
				var CompanyCode = oObjectData.CompanyCode;
				//Status
				aFilter.push(new sap.ui.model.Filter("STATUS",
					sap.ui.model.FilterOperator.EQ,
					filterway));
			  // Interface name
			  	aFilter.push(new sap.ui.model.Filter("IFNAME",
					sap.ui.model.FilterOperator.EQ,
					"ACDOC"));

			 // Interface name
			  	aFilter.push(new sap.ui.model.Filter("FROM",
					sap.ui.model.FilterOperator.EQ,
					""));
			 // Interface name
			  	aFilter.push(new sap.ui.model.Filter("IFVER",
					sap.ui.model.FilterOperator.EQ,
					"2"));
			     	aFilter.push(new sap.ui.model.Filter("sap-app-origin-hint",
					sap.ui.model.FilterOperator.EQ,
					"cfin_s4"));		

			}
			// set the app state 			
			oAppState.setData({
				"customFilter": aFilter
			}); // object of values needed to be restored
			oAppState.save();
			var CompString = "";
			var concatString = "";
			if(CompanyCode){ 
			// //  CompString = '{  "FILTERS  ":  {  "KEY_FIELD_45  ":  [  {  "SIGN  ":  "I  ",  "OPTION  ":  "EQ  ",  "LOW  ":"';
			// //  concatString = CompString + CompanyCode + '",  HIGH  ":  "  "  }  ]  }  }';			
		    var CompRange = [ {
				"SIGN" : 'I',
				"OPTION" : "EQ",
				"LOW" : CompanyCode
			}]
			var CompCodeRange = {				
					"KEY_FIELD_45" : CompRange
			}
			var compFilters = {
				"FILTERS" : CompCodeRange
			}
			}
			// // change the hash 
			var oHashChanger = sap.ui.core.routing.HashChanger.getInstance();
			var sOldHash = oHashChanger.getHash();
			var sNewHash = sOldHash + "?" + "sap-iapp-state=" + oAppState.getKey();
			oHashChanger.replaceHash(sNewHash);

			var hash = (oCrossAppNavigator && oCrossAppNavigator.hrefForExternal({
				target: {
					semanticObject: "AIFMessage",
					action: "startMessageMonitoring"
				},
				params:{
				FROM:"",
				IFNAME : "AC_DOC",	
				IFVER :"2",
				NS :"/FINCF",
				STATUS:	filterway,
				TIME : "1",
				TO :""			,
				FILTERS : compFilters,				  
				preferredMode : "edit"
				},
		// 		 "SelectOptions" : [
        // {
        //     "PropertyName" : "KEY_FIELD_45",
        //     "Ranges" : [ 
        //         {
        //         "Sign" : "I",
        //         "Option" : "EQ",
        //         "Low" : CompanyCode,
        //         "High" : null
        //         },
        //         {
        //         "Sign" : "I",
        //         "Option" : "EQ",
        //         "Low" : CompanyCode,
        //         "High" : null
        //         }
        //     ]
        // }],
				appStateKey: oAppState.getKey()
			}));
			oCrossAppNavigator.toExternal({
				target: {
					shellHash: hash
				}
			});

			},
			doCustomNavigation: function(sCardId, oContext, oNavigationEntry){
			debugger;
			  var oNewNavigationEntry = {};
    if (sCardId === "card01") {
        if (this._checkContext(oContext)) { //item level navigation
            var oEntity = oContext && oContext.getProperty(oContext.getPath());
            oNewNavigationEntry.label = null;
            oNewNavigationEntry.type = "com.sap.vocabularies.UI.v1.DataFieldWithUrl";
            oNewNavigationEntry.url = "#bpcfn_ageing-Display&/Pattern/" + oEntity.Color + "/" + oEntity.interface;
        } else { //header navigation
            oNewNavigationEntry.type = "com.sap.vocabularies.UI.v1.DataFieldForIntentBasedNavigation";
            oNewNavigationEntry.semanticObject = "SemanticObject";
            oNewNavigationEntry.action = "display";
        }
        return oNewNavigationEntry;
    }
},
     onInit: function() {
		debugger
			this.byId("AmtHbox").addStyleClass("amtmargin");		
			this.byId("Fex1").addStyleClass("stylecolor")			;
			this.getView().byId("idFOBlockedCardTable").getBindingInfo("items").template.setType("Active");
			this.GloabalEventBus = sap.ui.getCore().getEventBus();
this.GloabalEventBus.subscribe("OVPGlobalfilter", "OVPGlobalFilterSeacrhfired", this.onGlobalfilterApply.bind(this));
			// this.getView().byId("idFOBlockedCardTable").attachBrowserEvent("itemPress", this.navigateItem);
			
  },
 onGlobalfilterApply: function (sChannelID, sEventName, aFilters) {
	debugger
	var oModel = this.getView().getModel();
	var sEntitySet = "/" + "xBPCFNxACDOC_ERR_CDS1";
	var oSelect = [];
            oSelect.push = "num_aborts";
            oSelect.push = "num_errors";
            oSelect.push = "num_success";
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
	 formatAmount: function (fAmount) {
                if (fAmount === null || fAmount === undefined) {
                    return ""; // Handle null or undefined values
                }

                var oCurrencyFormat = NumberFormat.getCurrencyInstance({
                    showMeasure: false, // Set to true if you want to display the currency symbol
                    minFractionDigits: 0, // Minimum decimal places
                    maxFractionDigits: 0, // Maximum decimal places
                    groupingEnabled: true // Enable thousand separator
                    // You can also specify decimalSeparator and groupingSeparator if needed
                });
                return oCurrencyFormat.format(fAmount);
            },
  onAfterRendering: function () {
	
			filterset = 'N';
			var oModel = this.getView().getModel("mainModel");
			var sEntitySet = "/" + "xBPCFNxACDOC_ERR_CDS1";
            var oSelect = [];
            oSelect.push = "num_aborts";
            oSelect.push = "num_errors";
            oSelect.push = "num_success";
			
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
			var nErrorCount = 0,
				nSuccessCount = 0,
				nWarningCount = 0,
				nInfoCount = 0,
				nAbortCount = 0,
				nTotalExec = 0,
				nInvoice = 0,
				nInterface = data.results[0].interfaceName;
             debugger;
			if (data.results.length > 0) {
				nErrorCount = data.results[0].num_errors;
				if (filterset === 'N'){
				nSuccessCount = data.results[2].num_success;
				}else{
				nSuccessCount = data.results[0].num_success;	
				}
				nInfoCount = data.results[0].num_info;
				if(filterset === 'N'){
				nAbortCount = data.results[1].num_aborts;				
				var nCompCode = 'NNNN';
				}else{
					nAbortCount = data.results[0].num_aborts;
					nCompCode = data.results[0].CompanyCode;
					filterset = 'N';
				}
			    nInterface = data.results[0].interfaceName;
				nTotalExec = nErrorCount + nSuccessCount + nInfoCount + nAbortCount;
				// nExecution = nBlockedExecutionCount / nBlockedOrderCount * 100;
				// nInvoice = nBlockedInvoiceCount / nBlockedOrderCount * 100;
			}

			var aValues = [{
				"Text": "Functional",
				"Count": nErrorCount,
				"Pecentage": nErrorCount / nTotalExec * 100,
				"Field": "ErrorCount",
				"Value": true,
				"Color": "Error",
				"visible": nErrorCount == 0 ? false : true,
				"icon" : "sap-icon://error",								
				"colorbind" : "#FF0000",
				"interface" : nInterface,
				"rowcolor"	:"#FFFFED",
				"CompanyCode" : nCompCode
			}, {
				"Text": "Technical",
				"Count": nAbortCount,
				"Pecentage": nAbortCount / nTotalExec * 100,
				"Field": "AbortsCount",
				"Value": true,
				"Color": "Canceled",
				"visible": nAbortCount == 0 ? false : true,
				"icon" : "sap-icon://error",								
				"colorbind" : "#FF0000",
				"interface" : nInterface,
				"rowcolor"	:"#FFFFED",
				"CompanyCode" : nCompCode
			}, {
				"Text": "Success" ,
				"Count": nSuccessCount,
				"Pecentage": nSuccessCount / nTotalExec * 100,
				"Field": "SuccessCount",
				"Value": true,
				"Color": "Success",
				"visible": nSuccessCount == 0 ? false : true,
				"icon" : "sap-icon://sys-enter",
				"colorbind" : "#00FF00",
				"interface" : nInterface,
				"CompanyCode" : nCompCode
				
			}
		// {
		// 		"Text": "Info",
		// 		"Count": nInfoCount,
		// 		"Pecentage": nInfoCount / nTotalExec * 100,
		// 		"Field": "InfoCount",
		// 		"Value": true,
		// 		"Color": "Warning",
		// 		"visible": nInfoCount == 0 ? false : true
		// 	}
		];

			var oObject = {
				"Errors": aValues,
				"KPICounts": nTotalExec
			};

			var oModel = new sap.ui.model.json.JSONModel(oObject);
			this.getView().setModel(oModel, "AIFModel");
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
		
/** 
 * Check if context exists
//  * @param oContext : Context of line item that is clicked (empty for header click)
//  * @returns {boolean} : Y/N
 */
		
_checkContext: function(oContext) {
    return Object.keys(oContext).length > 0 ? true : false;
},
		
			_onNavigationbyItem: function (oEvent) {
				
			
			debugger;
			},	
			onCustomParams: function (oNavigateParams, oSelectionVariantParams) {
				debugger
			},
onCustomParams: function(oNavigateParams) {
			debugger;
            var aCustomSelectionVariant = [];
            var oCustomSelectionVariant = {
                path: "IFNAME",
                operator: "EQ",
                value1: "FINCF",
                value2: null,
                sign: "I"
            };
            aCustomSelectionVariant.push(oCustomSelectionVariant);
            return aCustomSelectionVariant;
        }
        }
		 
    });
})();
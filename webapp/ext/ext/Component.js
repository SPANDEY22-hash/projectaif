sap.ui.define(["sap/ovp/cards/custom/Component", "jquery.sap.global"],
function (CardComponent, jQuery) {
    "use strict";
    // sap.ui.getCore().applyTheme("sap_bluecrystal"); 
    return CardComponent.extend("projectaif.ext.ext.Component", {
    // use inline declaration instead of component.json to save 1 round trip
    metadata: {
        properties: {
        contentFragment: {
            type: "string",
            defaultValue: "projectaif.ext.ext.CustomCard",
        },
        headerFragment: {
            type: "string",
            defaultValue: "projectaif.ext.ext.CustomCardHeader",
        },
        footerFragment: {
            type: "string",
            defaultValue: "",
        },
        },

        version: "${version}",

        library: "sap.ovp",

        includes: [],

        dependencies: {
        libs: ["sap.m"],
        components: [],
        },
        config: {},
        customizing: {
        "sap.ui.controllerExtensions": {
            "sap.ovp.cards.generic.Card": {
            controllerName: "projectaif.ext.ext.CustomCard",
            },
        },
        },
    },
    });
}
);
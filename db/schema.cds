namespace supplier.agent;

using { cuid, managed } from '@sap/cds/common';

entity UserSupplier : cuid, managed {
    userId       : String(100) not null;
    supplierCode : String(10)  not null;
    contactEmail : String(255) not null;
}

annotate UserSupplier with @(assert.unique: { userIdUnique: [userId] });

annotate UserSupplier with @(
    title: 'User Supplier Mapping',
    UI.LineItem: [
        { Value: userId,       Label: 'User ID'        },
        { Value: supplierCode, Label: 'Supplier Code'  },
        { Value: contactEmail, Label: 'Contact Email'  }
    ],
    UI.FieldGroup #GeneralData: {
        Data: [
            { Value: userId,       Label: 'User ID'        },
            { Value: supplierCode, Label: 'Supplier Code'  },
            { Value: contactEmail, Label: 'Contact Email'  }
        ]
    },
    UI.Facets: [{
        $Type: 'UI.ReferenceFacet',
        Label: 'General',
        Target: '@UI.FieldGroup#GeneralData'
    }]
);

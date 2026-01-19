$(document).ready(function () {



    var ttheme = "";
    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });

    $("#export").click(function () {


        $("#grngrid").jqxGrid('exportdata', 'xlsx', 'GRNComplete');
    });



    function popiqc() {
        var source = {
            datatype: "xml",
            datafields: [
                { name: 'ID', type: 'int32' },
                { name: 'ItemCode', type: 'string' },
                { name: 'ItemName', type: 'string' },
                { name: 'InventoryUOM', type: 'string' },
                { name: 'customer', type: 'string' },
                { name: 'model', type: 'string' },
                { name: 'epnnum', type: 'string' },
                { name: 'currency', type: 'string' },
                { name: 'UnitPrice', type: 'float' },
                { name: 'PoQty', type: 'float' },
                { name: 'ReceivedQty', type: 'float' },
                { name: 'BalanceQty', type: 'float' },
                { name: 'BatchNO', type: 'string' },
                { name: 'BatchQty', type: 'float' },
                { name: 'WeightQty', type: 'float' },
                { name: 'ManufacturingDate', type: 'date' },
                { name: 'ExpiryDate', type: 'date' },
                { name: 'Remarks', type: 'string' },
                { name: 'BinNo', type: 'string' },
                { name: 'RackBinNumber', type: 'string' },
                { name: 'Location', type: 'string' },
                { name: 'TypeCustomer', type: 'string' },
                { name: 'CHALLANDATE', type: 'date' },
                { name: 'AWBDATE', type: 'date' },
                { name: 'BILLDATE', type: 'date' },
                { name: 'INVOICENUMBER', type: 'string' },
                { name: 'AWBNO', type: 'string' },
                { name: 'BILLNO', type: 'string' },
                { name: 'COURIER', type: 'string' },
                { name: 'PONUM', type: 'string' },
                { name: 'Created', type: 'date' },
                { name: 'CreatedBy', type: 'string' },
                { name: 'GRNUM', type: 'string' },
                { name: 'Visual', type: 'string' },
                { name: 'Visual_PCB', type: 'string' },
                { name: 'Functional', type: 'string' },
                { name: 'Mechanical', type: 'string' },
                { name: 'Functional_PCB', type: 'string' },
                { name: 'Consumables', type: 'string' },
                { name: 'category', type: 'string' },
                { name: 'vendor', type: 'string' },
                { name: 'Test', type: 'string' }
            ],
            async: false,
            record: 'iqcmodel',
            url: '/production/grngridreport',

        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        $('#grngrid').jqxGrid({
            width: '100%',
            theme: ttheme,
            height: 570,
            source: dataAdapter,
            columnsResize: true,
            enabletooltips: true,
            sortable: true,
            columnsHeight: 30,
            filterable: true,
            showfilterrow: true,
            editable: true,
            autoshowfiltericon: true,
            selectionmode: 'singlecell',

            columns: [
                { datafield: 'ID', text: 'ID', width: 100, cellsalign: 'left', editable: false },
                { datafield: 'GRNUM', text: 'GR Number', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'ItemCode', text: 'Item Code', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'ItemName', text: 'Item Name', width: 150, cellsalign: 'left', editable: false },
                { datafield: 'customer', text: 'Customer', width: 80, cellsalign: 'left', editable: false },
                { datafield: 'model', text: 'Model', width: 80, cellsalign: 'left', editable: false },
                { datafield: 'InventoryUOM', text: 'UOM', width: 80, cellsalign: 'left', editable: false },
                { datafield: 'vendor', text: 'Vendor', width: 80, cellsalign: 'left', editable: false },
                { datafield: 'epnnum', text: 'EPN', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'currency', text: 'Currency', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'UnitPrice', text: 'Unit Price', width: 100, cellsalign: 'right', editable: true },
                { datafield: 'PoQty', text: 'PO Quantity', width: 100, cellsalign: 'right', editable: true },
                { datafield: 'ReceivedQty', text: 'Received Quantity', width: 120, cellsalign: 'right', editable: true },
                { datafield: 'BalanceQty', text: 'Balance Quantity', width: 120, cellsalign: 'right', editable: true },
                { datafield: 'BatchNO', text: 'Batch', width: 100, cellsalign: 'left', editable: true },
                { datafield: 'BatchQty', text: 'Batch Qty', width: 100, cellsalign: 'right', editable: true },
                { datafield: 'WeightQty', text: 'Weight Qty', width: 100, cellsalign: 'right', editable: true, hidden:true  },
                { datafield: 'ManufacturingDate', text: 'Mfg Date', width: 120, cellsalign: 'center', cellsformat: 'd', editable: true },
                { datafield: 'ExpiryDate', text: 'Expiry Date', width: 120, cellsalign: 'center', cellsformat: 'd', editable: true },
                { datafield: 'Remarks', text: 'Remarks', width: 150, cellsalign: 'left', editable: true },
                { datafield: 'BinNo', text: 'Bin No', width: 100, cellsalign: 'left', editable: true },
                { datafield: 'RackBinNumber', text: 'Rack Bin', width: 100, cellsalign: 'left', editable: true },
                { datafield: 'Location', text: 'Location', width: 120, cellsalign: 'left', editable: true },
                { datafield: 'CHALLANDATE', text: 'Challan Date', width: 120, cellsalign: 'center', cellsformat: 'd', editable: true },
                { datafield: 'AWBDATE', text: 'AWB Date', width: 120, cellsalign: 'center', cellsformat: 'd', editable: true },
                { datafield: 'BILLDATE', text: 'Bill Date', width: 120, cellsalign: 'center', cellsformat: 'd', editable: true },
                { datafield: 'INVOICENUMBER', text: 'Invoice Number', width: 150, cellsalign: 'left', editable: true },
                { datafield: 'AWBNO', text: 'AWB No', width: 150, cellsalign: 'left', editable: true },
                { datafield: 'BILLNO', text: 'Bill No', width: 150, cellsalign: 'left', editable: true },
                { datafield: 'COURIER', text: 'Courier', width: 150, cellsalign: 'left', editable: true },
                { datafield: 'PONUM', text: 'PO Number', width: 150, cellsalign: 'left', editable: false },
                { datafield: 'Created', text: 'Created Date', width: 120, cellsalign: 'center', cellsformat: 'd', editable: false },
                { datafield: 'CreatedBy', text: 'Created By', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'Functional', text: 'Functional', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'Functional_PCB', text: 'Functional PCB', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'Mechanical', text: 'Mechanical', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'Visual', text: 'Visual', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'Visual_PCB', text: 'Visual PCB', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'Consumables', text: 'Consumables', width: 120, cellsalign: 'left', editable: false },
                { datafield: 'category', text: 'Category', width: 100, cellsalign: 'left', editable: false },
                { datafield: 'Test', text: 'Test', width: 100, cellsalign: 'left', editable: false, hidden: true }
            ]
        });
    }

    popiqc();
});
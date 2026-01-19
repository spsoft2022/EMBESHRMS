$(document).ready(function () {



    var ttheme = "";


    $("#export").jqxButton({ theme: ttheme, height: 25, width: 120 });

    $("#export").click(function () {
        $("#grn").jqxGrid('exportdata', 'xlsx', 'GRN Data');
    });


    function popgrid() {
        var source = {
            datatype: "xml",
            datafields: [
                { name: 'ID', type: 'int' },
                { name: 'ItemCode', type: 'string' },
                { name: 'ItemName', type: 'string' },
                { name: 'UnitPrice', type: 'float' },
                { name: 'PoQty', type: 'float' },
                { name: 'ReceivedQty', type: 'float' },
                { name: 'BalanceQty', type: 'float' },
                { name: 'Batch', type: 'string' },
                { name: 'BatchNO', type: 'string' },
                { name: 'BatchQty', type: 'int' },
                { name: 'BinNo', type: 'string' },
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
                { name: 'category', type: 'string' },
                { name: 'Functional', type: 'string' },
                { name: 'Mechanical', type: 'string' },
                { name: 'Visual', type: 'string' },
                { name: 'Visual_PCB', type: 'string' },
                { name: 'epnnum', type: 'string' },
                { name: 'Functional_PCB', type: 'string' },
                { name: 'Consumables', type: 'string' },
                { name: 'WeightQty', type: 'int' },
                { name: 'ManufacturingDate', type: 'date' },
                { name: 'ExpiryDate', type: 'date' },
                { name: 'Remarks', type: 'string' },
                { name: 'InventoryUOM', type: 'string' },
                { name: 'vendor', type: 'string' }
            ],
            async: false,
            record: 'iqcmodel',
            url: '/production/grngridreport'
        };

        var dataAdapter = new $.jqx.dataAdapter(source);

        $('#grn').jqxGrid({
            width: '100%',
            theme: ttheme,
            height: 570,
            source: dataAdapter,
            columnsResize: true,
            enabletooltips: true,
            sortable: true,
            filterable: true,
            showfilterrow: true,
            autoshowfiltericon: true,
            editable: true,
            selectionmode: 'singlecell',
            columns: [
                { datafield: 'ID', text: 'ID', width: 50 },
                { datafield: 'ItemCode', text: 'Item Code', width: 120 },
                { datafield: 'ItemName', text: 'Item Name', width: 250 },
                { datafield: 'vendor', text: 'Vendor Name', width: 250,hidden:true },
                { datafield: 'UnitPrice', text: 'Unit Price', width: 100, cellsalign: 'right' },
                { datafield: 'PoQty', text: 'PO Qty', width: 100, cellsalign: 'right' },
                { datafield: 'ReceivedQty', text: 'Received Qty', width: 120, cellsalign: 'right' },
                { datafield: 'BalanceQty', text: 'Balance Qty', width: 120, cellsalign: 'right' },
                { datafield: 'Batch', text: 'Batch', width: 100, hidden:true },
                { datafield: 'BatchNO', text: 'Batch No', width: 120 },
                { datafield: 'BatchQty', text: 'Batch Qty', width: 100, cellsalign: 'right' },
                { datafield: 'WeightQty', text: 'Weight Qty', width: 100, cellsalign: 'right' },
                { datafield: 'ManufacturingDate', text: 'Mfg Date', width: 120, cellsformat: 'd' },
                { datafield: 'ExpiryDate', text: 'Expiry Date', width: 120, cellsformat: 'd' },
                { datafield: 'BinNo', text: 'Bin No', width: 100 },
                { datafield: 'RackBinNumber', text: 'Rack Bin', width: 100 },
                { datafield: 'Location', text: 'Location', width: 120 },
                { datafield: 'TypeCustomer', text: 'Type', width: 100 },
                { datafield: 'CHALLANDATE', text: 'Challan Date', width: 120, cellsformat: 'd' },
                { datafield: 'AWBDATE', text: 'AWB Date', width: 120, cellsformat: 'd' },
                { datafield: 'BILLDATE', text: 'Bill Date', width: 120, cellsformat: 'd' },
                { datafield: 'INVOICENUMBER', text: 'Invoice Number', width: 150 },
                { datafield: 'AWBNO', text: 'AWB No', width: 150 },
                { datafield: 'BILLNO', text: 'Bill No', width: 150 },
                { datafield: 'COURIER', text: 'Courier', width: 100 },
                { datafield: 'PONUM', text: 'PO Number', width: 150 },
                { datafield: 'Created', text: 'Created Date', width: 120, cellsformat: 'd' },
                { datafield: 'CreatedBy', text: 'Created By', width: 120, hidden: true },
                { datafield: 'GRNUM', text: 'GRN Number', width: 150 },
                { datafield: 'category', text: 'Category', width: 100 },
                { datafield: 'epnnum', text: 'EPN Number', width: 150 },
                { datafield: 'Functional', text: 'Functional', width: 100 },
                { datafield: 'Mechanical', text: 'Mechanical', width: 100 },
                { datafield: 'Visual', text: 'Visual', width: 100 },
                { datafield: 'Visual_PCB', text: 'Visual PCB', width: 100 },
                { datafield: 'Functional_PCB', text: 'Functional PCB', width: 120 },
                { datafield: 'Consumables', text: 'Consumables', width: 120 },
                { datafield: 'Remarks', text: 'Remarks', width: 150, hidden: true },
                { datafield: 'InventoryUOM', text: 'UOM', width: 100 }
            ]
        });
    }



    popgrid();

});
$(document).ready(function () {

    var ttheme = "";


    $("#export").jqxButton({ theme: ttheme, height: 25, width: 120 });

    $("#export").click(function () {


        $("#invgrid").jqxGrid('exportdata', 'xlsx', 'Stock_In_Hand Transactions');
    });
    function popInvHistoryReport() {
        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'number' },
                { name: 'itemCode', type: 'string' },
                { name: 'batchNumber', type: 'string' },
                { name: 'docNumber', type: 'string' },
                { name: 'prdNumber', type: 'string' },
                { name: 'initialStock', type: 'number' },
                { name: 'req', type: 'number' },
                { name: 'wip', type: 'number' },
                { name: 'avlStock', type: 'number' },
                { name: 'rtsN_NEW', type: 'string' },
                { name: 'timestamp', type: 'date' },
                { name: 'epn', type: 'string' }
            ],
            url: '/Masters/INVTransactions',  
            async: false
        };

        var dataAdapter = new $.jqx.dataAdapter(source, {
            loadComplete: function (records) {
                console.log(" InvHistory Loaded:", records);
            },
            loadError: function (xhr, status, error) {
                console.error(" Failed to load InvHistory:", error);
            }
        });

        $('#invgrid').jqxGrid({
            width: '100%',
            theme: ttheme,  
            height: 500,
            source: dataAdapter,
            pageable: true,
            sortable: true,
            filterable: true,
            showfilterrow: true,
            columnsresize: true,
            editable: false,
            selectionmode: 'singlecell',
            columns: [
                { datafield: 'id', text: 'ID', width: 80, cellsalign: 'center' },
                { datafield: 'itemCode', text: 'Item Code', width: 120 },
                { datafield: 'batchNumber', text: 'Batch Number', width: 120 },
                { datafield: 'docNumber', text: 'Doc Number', width: 120 },
                { datafield: 'prdNumber', text: 'PRD Number', width: 120 },
                {
                    datafield: 'initialStock', text: 'Store Available Stock',
                    width: 120, cellsalign: 'right', cellsformat: 'f2'
                },
                { datafield: 'req', text: 'Required Qty', width: 100, cellsalign: 'right', cellsformat: 'f2' },
                { datafield: 'wip', text: 'Consumable Qty', width: 100, cellsalign: 'right', cellsformat: 'f2' },
                { datafield: 'avlStock', text: 'Available Stock', width: 130, cellsalign: 'right', cellsformat: 'f2' },
                { datafield: 'rtsN_NEW', text: 'RTSM NEW', width: 120 },
                {
                    datafield: 'timestamp',
                    text: 'Timestamp',
                    width: 150,
                    cellsalign: 'center',
                    cellsformat: 'dd-MMM-yyyy HH:mm'
                },
                { datafield: 'epn', text: 'EPN', width: 100 }
            ]
        });
    }

    popInvHistoryReport();
});
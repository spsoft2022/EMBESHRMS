$(document).ready(function () {

    var ttheme = "";


    $("#export").jqxButton({ theme: ttheme, height: 25, width: 120 });

    $("#export").click(function () {


        $("#rtsmgrid").jqxGrid('exportdata', 'xlsx', 'RTSM Transactions');
    });

    function popRTSMReport() {
        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'number' },
                { name: 'prdNumber', type: 'string' },
                { name: 'itemCode', type: 'string' },
                { name: 'itemName', type: 'string' },
                { name: 'reqQty', type: 'number' },
                { name: 'issueQty', type: 'number' },
                { name: 'batchNumber', type: 'string' },
                { name: 'consumeQty', type: 'number' },
                { name: 'rtsm', type: 'number' },
                { name: 'createdDate', type: 'date' },
                { name: 'createdBy', type: 'string' },
                { name: 'rtsmNum', type: 'string' }
            ],
            url: '/production/rtsmtransaction', 
            async: false
        };

        var dataAdapter = new $.jqx.dataAdapter(source, {
            loadError: function (xhr, status, error) {
                console.error("❌ RTSM Report loading failed:", error);
                console.error("XHR:", xhr.responseText);
            }
        });

        $('#rtsmgrid').jqxGrid({
            width: '100%',
            theme: ttheme,
            height: 500,
            source: dataAdapter,
            pageable: true,
            columnsResize: true,
            sortable: true,
            filterable: true,
            showfilterrow: true,
            editable: false,
            autoshowfiltericon: true,
            selectionmode: 'singlecell',
            columns: [
                { datafield: 'id', text: 'ID', width: 80, cellsalign: 'center' },
                { datafield: 'rtsmNum', text: 'RTSM Number', width: 150 },
                { datafield: 'prdNumber', text: 'Production Number', width: 150 },
                { datafield: 'itemCode', text: 'Item Code', width: 150 },
                { datafield: 'itemName', text: 'Item Name', width: 200 },
                { datafield: 'batchNumber', text: 'Batch Number', width: 150 },
                { datafield: 'reqQty', text: 'Required Qty', width: 120, cellsalign: 'right' },
                { datafield: 'issueQty', text: 'Issued Qty', width: 120, cellsalign: 'right' },
                { datafield: 'consumeQty', text: 'Consumed Qty', width: 120, cellsalign: 'right' },
                { datafield: 'rtsm', text: 'RTSM', width: 120, cellsalign: 'right' },
                {
                    text: 'Delta',
                    datafield: 'delta',
                    width: 120,
                    cellsalign: 'right',
                    cellsrenderer: function (row, columnfield, value, defaulthtml, columnproperties, rowdata) {
                        let delta = (rowdata.consumeQty || 0) - (rowdata.reqQty || 0);
                        return `<div style="text-align:right; padding:4px;">${delta}</div>`;
                    }
                },
                {
                    datafield: 'createdDate',
                    text: 'Created Date',
                    width: 150,
                    columntype: 'datetimeinput',
                    cellsformat: 'dd-MMM-yyyy',
                    cellsalign: 'center'
                },
                { datafield: 'createdBy', text: 'Created By', width: 120 },
            ]
        });
    }

    popRTSMReport();
});
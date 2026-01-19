
$(document).ready(function () {
    var ttheme1 = "darkblue";

    $("#fromdate, #todate").jqxDateTimeInput({ width: '100%', height: 30, theme: ttheme1 });
    $('#fromdate,#todate').on('close', function (event) {
        var date = event.args.date;
        var formattedDate = $.jqx.dataFormat.formatdate(date, 'yyyy-MM-dd');
    });


    $('#search').on('click', function () {
        const fromDate = $('#fromdate').jqxDateTimeInput('getText');
        const toDate = $('#todate').jqxDateTimeInput('getText');

        if (!fromDate || !toDate) {
            alert('Please select both From Date and To Date.');
            return;
        }

        popbom(fromDate, toDate);
    });



    function popbom(fromDate, toDate) {
        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'workOrderNumber', type: 'string' },
                { name: 'WorkOrderDate', type: 'date' },
                { name: 'dueDate', type: 'date' },
                { name: 'workOrderStatus', type: 'string' },
                { name: 'productNumber', type: 'string' },
                { name: 'productDesc', type: 'string' },
                { name: 'plannedQuantity', type: 'string' },
                { name: 'warehouse', type: 'string' },
                { name: 'createdby', type: 'string' },
                { name: 'modified', type: 'date' },
                { name: 'salesOrder', type: 'string' },
                { name: 'modifiedby', type: 'string' },
                { name: 'customer', type: 'string' },


            ],


            async: false,
            url: '/common/GetWorkorder',
            data: {
                fromDate: fromDate,
                toDate: toDate
            },
            async: false

        };
        const dataAdapter = new $.jqx.dataAdapter(source, {
            contentType: 'application/json; charset=utf-8',
            loadComplete: function (data) {
                console.log("Grid Data Loaded:", data);
            },
            loadError: function (xhr, status, error) {
                console.error("Error loading data: ", error);
            }
        });


       

        $('#workreport').jqxGrid(

            {

                width: '100%',
                theme: ttheme1,
                height: 400,
                source: dataAdapter,
                pageable: false,
                columnsResize: true,
                enabletooltips: true,
                sortable: true,
                columnsHeight: 30,
                filterable: true,
                showfilterrow: true,
                editable: false,
                autoshowfiltericon: true,
                enabletooltips: true,
                selectionmode: 'singlecell',
                columns: [

                   

                    { datafield: 'id', text: 'ID', cellsalign: 'left', editable: false, hidden: true },
                    { datafield: 'salesOrder', width: '9%', text: 'Customer PO', cellsalign: 'left', editable: true, hidden: false },

                    { datafield: 'workOrderNumber', width: '9%', text: 'WorkOrderNumber', cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'WorkOrderDate', text: 'Created Date', cellsalign: 'left', editable: true, hidden: true, cellsformat: 'dd-MM-yyyy' },
                    { datafield: 'workOrderStatus', text: 'Status', cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'plannedQuantity', text: 'Quantity', width: '5%', cellsalign: 'left', editable: false },

                    { datafield: 'customer', text: 'Customer', cellsalign: 'left', editable: false },
                    { datafield: 'modified', text: 'Created Date', cellsalign: 'left', editable: true, hidden: false, cellsformat: 'dd-MM-yyyy' },

                    { datafield: 'dueDate', text: 'Due Date', cellsalign: 'left', editable: true, hidden: true, cellsformat: 'dd-MM-yyyy' },

                    { datafield: 'productNumber', text: 'ItemCode', cellsalign: 'left', editable: false },
                    { datafield: 'productDesc', text: 'ItemName', cellsalign: 'left', editable: false },
                    { datafield: 'warehouse', text: 'Warehouse', cellsalign: 'left', editable: false, hidden: true },
                    { datafield: 'createdby', text: 'Created by', cellsalign: 'left', editable: true, hidden: false },

                ]

            }
        );


    }
 
});
$(document).ready(function () {

    const ttheme = "darkblue";
    function Approvereq() {


        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'lift', type: 'string' },
                { name: 'name', type: 'string' },
                { name: 'employeeNumber', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'purpose', type: 'string' },
                { name: 'reason', type: 'string' },
                { name: 'createdOn', type: 'date' },
                { name: 'l1status', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'documentNumber', type: 'string' },






            ],
            async: false,
            url: '/production/GetApprovegatepass2',
            dataType: 'json',
            contentType: 'application/json; charset=utf-8',
            type: 'GET',
        };

        var dataAdapter = new $.jqx.dataAdapter(source);

        $('#Gatepassgrid').jqxGrid({
            width: '100%',
            theme: ttheme,
            height: 400,
            source: dataAdapter,
            pageable: true,
            columnsResize: true,
            enabletooltips: true,
            sortable: true,
            columnsHeight: 30,
            filterable: true,
            showfilterrow: true,
            editable: false,
            autoshowfiltericon: true,
            selectionmode: 'singlecell',
            columns: [
                { datafield: 'id', text: 'ID', width: 150, cellsalign: 'left' },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, cellsalign: 'left' },
                { datafield: 'lift', text: 'shift', width: 150, cellsalign: 'left' },
                { datafield: 'name', text: 'Name', width: 250, cellsalign: 'left' },
                { datafield: 'employeeNumber', text: 'Employee Number', width: 150, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 150, cellsalign: 'left' },
                { datafield: 'purpose', text: 'Purpose', width: 150, cellsalign: 'left' },
                { datafield: 'reason', text: 'Reason', width: 150, cellsalign: 'left' },
                { datafield: 'createdOn', text: 'Created On', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },






            ]
        });
    }
    Approvereq();
});
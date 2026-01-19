$(document).ready(function () {



    var ttheme = "";



    function popmat() {

        const source = {
            datatype: "json",
            datafields: [

                { name: 'id', type: 'int' },
                { name: 'userId', type: 'string' },
                { name: 'name', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'reqDate', type: 'date' },
                { name: 'itemCode', type: 'string' },
                { name: 'itemDescription', type: 'string' },
                { name: 'uom', type: 'string' },
                { name: 'matReqFormNum', type: 'string' },
                { name: 'createdBy', type: 'string' },
                { name: 'createdDate', type: 'date' },
                { name: 'avlQty', type: 'string' },
                { name: 'issuedQty', type: 'string' },
                { name: 'remarks', type: 'string' },
                { name: 'l1Status', type: 'string' },
                { name: 'l2Status', type: 'string' }


            ],
            async: false,
            url: '/production/GetMaterialReport',
            contentType: 'application/json; charset=utf-8',
            type: 'GET',
            data: {

                style: "full",
                maxrows: 50,
            },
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
        console.log(dataAdapter._source);
        console.log(dataAdapter.records);



        $('#material').jqxGrid({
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
            rowsheight: 35,
            columns: [

                { datafield: 'id', text: 'Id', width: 150, cellsalign: 'left' },
                { datafield: 'userId', text: 'User Id', width: 150, cellsalign: 'left' },
                { datafield: 'name', text: 'Name', width: 250, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'itemCode', text: 'Item Code', width: 150, cellsalign: 'left' },
                { datafield: 'itemDescription', text: 'Item Description', width: 150, cellsalign: 'left' },
                { datafield: 'uom', text: 'UOM', width: 150, cellsalign: 'left' },
                { datafield: 'createdBy', text: 'Created By', width: 120, cellsalign: 'left' },
                { datafield: 'avlQty', text: 'Available Quantity', width: 120, cellsalign: 'left' },
                { datafield: 'remarks', text: 'Remarks', width: 120, cellsalign: 'left' },
                { datafield: 'issuedQty', text: 'Issued Quantity', width: 120, cellsalign: 'left' },
                { datafield: 'createdDate', text: 'Created Date', width: 120, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'reqDate', text: 'Requested Date', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'matReqFormNum', text: 'Material Request Form Number', width: 150, cellsalign: 'left' },
                {
                    datafield: 'l1Status',
                    text: 'L1 Approval Status',
                    width: 150,
                    cellsalign: 'left',
                    cellsrenderer: function (row, columnfield, value) {
                        let bgColor = '', textColor = '';
                        if (value === 'Y') { bgColor = '#d4edda'; textColor = '#155724'; }
                        else if (value === 'R') { bgColor = '#f8d7da'; textColor = '#721c24'; }
                        else if (value === 'NAP') { bgColor = '#fff3cd'; textColor = '#856404'; }
                        return `<div style="background-color: ${bgColor}; color: ${textColor}; height: 100%; padding: 10px;">${value}</div>`;
                    }
                },
                {
                    datafield: 'l2Status',
                    text: 'L2 Approval Status',
                    width: 150,
                    cellsalign: 'left',
                    cellsrenderer: function (row, columnfield, value) {
                        let bgColor = '', textColor = '';
                        if (value === 'Y') { bgColor = '#d4edda'; textColor = '#155724'; }
                        else if (value === 'R') { bgColor = '#f8d7da'; textColor = '#721c24'; }
                        else if (value === 'NAP') { bgColor = '#fff3cd'; textColor = '#856404'; }
                        return `<div style="background-color: ${bgColor}; color: ${textColor}; height: 100%; padding: 10px;">${value}</div>`;
                    }
                }
            ]
        });
    }
    popmat()
});
$(document).ready(function () {



    var ttheme = "";


    function setDynamicPageSizeOptions(gridId) {
        const grid = $('#' + gridId);

        // Get total rows in grid
        const totalRows = grid.jqxGrid('getdatainformation').rowscount;
        if (totalRows === 0) return; // no data

        const halfRows = Math.ceil(totalRows / 2);

        // Default page size options
        let pageSizeOptions = ['10', '20'];

        if (halfRows > 20) pageSizeOptions.push(halfRows.toString());
        if (totalRows > halfRows) pageSizeOptions.push(totalRows.toString());

        // Update the grid
        grid.jqxGrid({ pagesizeoptions: pageSizeOptions });

        // Optionally, set pagesize to half rows or some default
        grid.jqxGrid({ pagesize: halfRows > 20 ? halfRows : 15 });
    }

    function popmat() {
        const source = {
            datatype: "json",
            datafields: [
                { name: 'lift', type: 'string' },
                { name: 'name', type: 'string' },
                { name: 'employeeNumber', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'purpose', type: 'string' },
                { name: 'reason', type: 'string' },
                { name: 'createdOn', type: 'date' },
                { name: 'l1status', type: 'string' },
                { name: 'tleave', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'documentNumber', type: 'string' },
                { name: 'outTime', type: 'time' },
                { name: 'inTime', type: 'time' }
            ],
            url: '/production/GetGatepassReport',
            type: 'GET',
            async: true,
            data: { style: "full", maxrows: 50 },
            contentType: 'application/json; charset=utf-8'
        };

        const dataAdapter = new $.jqx.dataAdapter(source, {
            loadComplete: function (data) {
                console.log("Data loaded from server:", data); // check the returned rows
            },
            loadError: function (xhr, status, error) {
                console.error("Error loading data:", error);
            }
        });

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
            rowsheight: 35,
            columns: [
                { datafield: 'lift', text: 'Shift', width: 150, cellsalign: 'left' },
                { datafield: 'name', text: 'Name', width: 250, cellsalign: 'left' },
                { datafield: 'employeeNumber', text: 'Employee Number', width: 150, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 150, cellsalign: 'left' },
                { datafield: 'purpose', text: 'Purpose', width: 150, cellsalign: 'left' },
                { datafield: 'tleave', text: 'Leave Type', width: 150, cellsalign: 'left' },
                { datafield: 'reason', text: 'Reason', width: 150, cellsalign: 'left' },
                { datafield: 'inTime', text: 'IN Time', width: 120, cellsalign: 'left' },
                { datafield: 'outTime', text: 'Out Time', width: 120, cellsalign: 'left' },
                { datafield: 'createdOn', text: 'Created On', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, cellsalign: 'left' },
                {
                    datafield: 'l1status', text: 'L1 Approval Status', width: 150, cellsalign: 'left',
                    cellsrenderer: function (row, columnfield, value) {
                        let bgColor = '', textColor = '';
                        if (value === 'Y') { bgColor = '#d4edda'; textColor = '#155724'; }
                        else if (value === 'R') { bgColor = '#f8d7da'; textColor = '#721c24'; }
                        else if (value === 'NAP') { bgColor = '#fff3cd'; textColor = '#856404'; }
                        return `<div style="background-color: ${bgColor}; color: ${textColor}; height: 100%; padding: 10px;">${value}</div>`;
                    }
                },
                {
                    datafield: 'l2status', text: 'L2 Approval Status', width: 150, cellsalign: 'left',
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

        // ✅ Dynamic pagination after grid loads
        $('#Gatepassgrid').on('bindingcomplete', function () {
            const grid = $(this);
            const totalRows = grid.jqxGrid('getdatainformation').rowscount;
            console.log("Total Rows in Grid:", totalRows);

            setDynamicPageSizeOptions('Gatepassgrid'); // your function that sets half & total rows
        });
    }

    // Call to populate the grid
    popmat();

});
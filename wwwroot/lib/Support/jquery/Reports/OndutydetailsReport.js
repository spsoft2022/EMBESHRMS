$(document).ready(function () {

    var ttheme = "";

    function popmat() { // no parameters needed now
        const source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'employeeId', type: 'string' },
                { name: 'employeeName', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'placeOfVisit', type: 'string' },
                { name: 'purposeOfVisit', type: 'string' },
                { name: 'outTime', type: 'time' },
                { name: 'inTime', type: 'time' },
                { name: 'noOfHours', type: 'number' },
                { name: 'outStationDutyFrom', type: 'date' },
                { name: 'outStationDutyTo', type: 'date' },
                { name: 'noOfDays', type: 'int' },
                { name: 'contactNo', type: 'string' },
                { name: 'remarks', type: 'string' },
                { name: 'l1status', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'documentNumber', type: 'string' }
            ],
            async: false,
            url: '/production/GetOndutydetailsReport', 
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

        $('#Onduty').jqxGrid({
            width: '100%',
            theme: ttheme,
            height: 400,
            source: dataAdapter,
            pageable: true,
            pagesize: 100,
            pagesizeoptions: ['100', '200', '500'],
            columnsResize: true,
            enabletooltips: true,
            sortable: true,
            columnsHeight: 30,
            filterable: true,
            showfilterrow: true,
            editable: false,
            autoshowfiltericon: true,
            selectionmode: 'checkbox',
            rowsheight: 35,
            columns: [
                { datafield: 'id', text: 'ID', width: 100 },
                { datafield: 'employeeId', text: 'Employee ID', width: 150 },
                { datafield: 'employeeName', text: 'Employee Name', width: 200 },
                { datafield: 'designation', text: 'Designation', width: 150 },
                { datafield: 'department', text: 'Department', width: 120 },
                { datafield: 'placeOfVisit', text: 'Place Of Visit', width: 150 },
                { datafield: 'purposeOfVisit', text: 'Purpose Of Visit', width: 150 },
                { datafield: 'outTime', text: 'Out Time', width: 120, cellsformat: 'HH:mm' },
                { datafield: 'inTime', text: 'In Time', width: 120, cellsformat: 'HH:mm' },
                { datafield: 'noOfHours', text: 'No Of Hours', width: 120 },
                { datafield: 'outStationDutyFrom', text: 'From Date', width: 150, cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'outStationDutyTo', text: 'To Date', width: 150, cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'noOfDays', text: 'No Of Days', width: 120 },
                { datafield: 'contactNo', text: 'Contact No', width: 150 },
                { datafield: 'remarks', text: 'Remarks', width: 150 },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, hidden: true },
                {
                    datafield: 'l1status',
                    text: 'L1 Approval Status',
                    width: 150,
                    cellsalign: 'left',
                    cellsrenderer: function (row, columnfield, value, defaulthtml, columnproperties, rowdata) {
                        let bgColor = '';
                        let textColor = '';

                        if (value === 'Y') {
                            bgColor = '#d4edda';
                            textColor = '#155724';
                        } else if (value === 'R') {
                            bgColor = '#f8d7da';
                            textColor = '#721c24';
                        } else if (value === 'NAP') {
                            bgColor = '#fff3cd';
                            textColor = '#856404';
                        }

                        return `<div style="background-color: ${bgColor}; color: ${textColor}; height: 100%; padding: 10px;">${value}</div>`;
                    },
                },

                {
                    datafield: 'l2status',

                    text: 'L2 Approval Status',
                    width: 150,
                    cellsalign: 'left',
                    cellsrenderer: function (row, columnfield, value, defaulthtml, columnproperties, rowdata) {
                        let bgColor = '';
                        let textColor = '';

                        if (value === 'Y') {
                            bgColor = '#d4edda';
                            textColor = '#155724';
                        } else if (value === 'R') {
                            bgColor = '#f8d7da';
                            textColor = '#721c24';
                        } else if (value === 'NAP') {
                            bgColor = '#fff3cd';
                            textColor = '#856404';
                        }

                        return `<div style="background-color: ${bgColor}; color: ${textColor}; height: 100%; padding: 10px;">${value}</div>`;
                    },
                },

            ]
        });
    }

  
    popmat();
});

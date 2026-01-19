$(document).ready(function () {

    var ttheme = "";

    $("#fromdate").jqxDateTimeInput({ width: '100%', height: 30, theme: ttheme, formatString: "dd-MM-yyyy" });
    $("#todate").jqxDateTimeInput({ width: '100%', height: 30, theme: ttheme, formatString: "dd-MM-yyyy" });

    $("#fromdate, #todate").on("valueChanged", function () {
        autoLoadLeaveGrid();
    });

    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });

    $("#export").click(function () {


        $("#leavereqgrid").jqxGrid('exportdata', 'xlsx', 'Leave Requests');
    });

    function autoLoadLeaveGrid() {

        var from = $("#fromdate").jqxDateTimeInput('getText');
        var to = $("#todate").jqxDateTimeInput('getText');

        if (!from || !to) {
            return;
        }

        const source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'number' },
                { name: 'employeeCode', type: 'string' },
                { name: 'requestDate', type: 'date' },
                { name: 'name', type: 'string' },
                { name: 'leaveType', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'fromDate', type: 'date' },
                { name: 'toDate', type: 'date' },
                { name: 'numDays', type: 'number' },

                // balances
                { name: 'clBalance', type: 'number' },
                { name: 'elBalance', type: 'number' },
                { name: 'coffBalance', type: 'number' },
                { name: 'slBalance', type: 'number' },

                { name: 'remarks', type: 'string' },
                { name: 'documentNumber', type: 'string' },
                { name: 'l1Status', type: 'string' },
                { name: 'l2Status', type: 'string' },
                { name: 'qualification', type: 'string' },
                { name: 'doj', type: 'string' },

                // applied leave counts
                { name: 'clLeaves', type: 'string' },
                { name: 'coffLeaves', type: 'string' },
                { name: 'elLeaves', type: 'string' },
                { name: 'slLeaves', type: 'string' }
            ],
            url: "/production/GetleaveReport",
            type: "GET",
            data: {
                FromDate: from,
                ToDate: to
            }
        };

        const dataAdapter = new $.jqx.dataAdapter(source);

        $("#leavereqgrid").jqxGrid({
            width: "100%",
            height: 600,
            theme: "darkblue",
            source: dataAdapter,
            pageable: true,
            sortable: true,
            showfilterrow: true,
            filterable: true,
            altrows: true,
            columnsresize: true,
            columns: [
                { text: 'ID', datafield: 'id', width: 80 },

                { text: 'Employee Code', datafield: 'employeeCode', width: 130 },
                { text: 'Name', datafield: 'name', width: 160 },
                { text: 'Designation', datafield: 'designation', width: 150 },
                { text: 'Department', datafield: 'department', width: 150 },

                { text: 'From Date', datafield: 'fromDate', width: 120, cellsformat: 'dd-MM-yyyy' },
                { text: 'To Date', datafield: 'toDate', width: 120, cellsformat: 'dd-MM-yyyy' },
                { text: 'No. of Days', datafield: 'numDays', width: 100 },

                { text: 'Leave Type', datafield: 'leaveType', width: 140 },
                { text: 'L1 Status', datafield: 'l1Status', width: 120 },
                { text: 'L2 Status', datafield: 'l2Status', width: 120 },

                { text: 'Request Date', datafield: 'requestDate', width: 130, cellsformat: 'dd-MM-yyyy' },
                { text: 'Document No', datafield: 'documentNumber', width: 150 },

                // Balances
                { text: 'CL Balance', datafield: 'clBalance', width: 110 },
                { text: 'EL Balance', datafield: 'elBalance', width: 110 },
                { text: 'Coff Balance', datafield: 'coffBalance', width: 110 },
                { text: 'SL Balance', datafield: 'slBalance', width: 110 },

                { text: 'Remarks', datafield: 'remarks', width: 200 },

                // Extra details
                { text: 'Qualification', datafield: 'qualification', width: 160 },
                { text: 'DOJ', datafield: 'doj', width: 120 },

                // Leave Counts
                { text: 'CL Leaves', datafield: 'clLeaves', width: 130 },
                { text: 'Coff Leaves', datafield: 'coffLeaves', width: 130 },
                { text: 'EL Leaves', datafield: 'elLeaves', width: 130 },
                { text: 'SL Leaves', datafield: 'slLeaves', width: 130 }
            ]
        });
    }


    function statusRenderer(row, column, value) {
        let bg = "", color = "";
        if (value === "Y") { bg = "#d4edda"; color = "#155724"; }
        else if (value === "R") { bg = "#f8d7da"; color = "#721c24"; }
        else if (value === "NAP") { bg = "#fff3cd"; color = "#856404"; }

        return `<div style="background:${bg}; padding:8px; color:${color}; height:100%"> ${value} </div>`;
    }

});

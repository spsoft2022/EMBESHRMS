$(document).ready(function () {
    var ttheme1 = "darkblue";

    $("#empid").jqxInput({ height: 30, width: '100%' });

    $("#fromdate,#todate").jqxDateTimeInput({ width: '100%', height: 30, theme: ttheme1 });
    $('#fromdate, #todate').on('close', function (event) {
        var date = event.args.date;
        var formattedDate = $.jqx.dataFormat.formatdate(date, 'yyyy-MM-dd');
    });




    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme1 });

    $("#export").click(function () {


        $("#empgrid").jqxGrid('exportdata', 'xlsx', 'Employee Details');
    });

    $("#search").on('click', function () {
        var Empcode = $('#empid').val()?.trim(); 

        if (!Empcode) {
            toastr.error('Please Enter EmployeId');
            return;
        }

        loadEmployeeAttendanceData();
    });

    function loadEmployeeAttendanceData() {
        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' }, 
                { name: 'employeeCode', type: 'string' }, 
                { name: 'logDate', type: 'date' },
                { name: 'punchIn', type: 'date' },
                { name: 'punchOut', type: 'date' },
                { name: 'totalDuration', type: 'string' },  
                { name: 'extraMinutes', type: 'int' }
            ],
            url: '/production/GetEmpDataExtraHours',
            data: {
                FromDate: $("#fromdate").val(),
                ToDate: $("#todate").val(),
                EmployeeCode: $("#empid").val()
            },
            type: 'GET'
        };

        var dataAdapter = new $.jqx.dataAdapter(source, {
            contentType: 'application/json; charset=utf-8',
            loadError: function (xhr, status, error) {
                toastr.error("Error loading data: " + error);
            }
        });

        $('#empgrid').jqxGrid({
            width: '100%',
            theme: 'material',
            height: 400,
            source: dataAdapter,
            pageable: true,
            filterable: true,
            sortable: true,
            showfilterrow: true,
            columnsresize: true,
            altrows: true,
            columnsheight: 30,
            columns: [
                { text: 'ID', dataField: 'id', width: 120 , hidden:true},
                { text: 'Employee Code', dataField: 'employeeCode', width: 120 },
                { text: 'Log Date', dataField: 'logDate', width: 120, cellsformat: 'yyyy-MM-dd' },
                { text: 'Punch In', dataField: 'punchIn', width: 180, cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                { text: 'Punch Out', dataField: 'punchOut', width: 180, cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                { text: 'Total Duration', dataField: 'totalDuration', width: 150, cellsalign: 'center' },
                { text: 'Extra Minutes', dataField: 'extraMinutes', width: 130, cellsalign: 'right' }
            ]
        });
    }


});
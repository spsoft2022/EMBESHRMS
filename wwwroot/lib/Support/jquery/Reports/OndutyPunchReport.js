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
                { name: 'extraMinutes', type: 'int' },
                { name: 'onDutyStatus', type: 'string' },

                
                { name: 'onDutyInTime', type: 'date' },
                { name: 'onDutyOutTime', type: 'date' },
                { name: 'onDutyHours', type: 'float' },
                { name: 'placeOfVisit', type: 'string' },
                { name: 'purposeOfVisit', type: 'string' }

                

            ],
            url: '/production/GetOndutyReport',
         

            data: {
                FromDate: $.jqx.dataFormat.formatdate($("#fromdate").jqxDateTimeInput('getDate'), 'yyyy-MM-dd'),
                ToDate: $.jqx.dataFormat.formatdate($("#todate").jqxDateTimeInput('getDate'), 'yyyy-MM-dd'),
                EmployeeCode: $("#empid").val()
            },


            type: 'GET'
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

        $('#empgrid').jqxGrid({
            width: '100%',
            theme: ttheme1,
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
                { text: 'ID', dataField: 'id', width: 120, hidden: true },
                { text: 'Employee Code', dataField: 'employeeCode', width: 120 },
                { text: 'Log Date', dataField: 'logDate', width: 120, cellsformat: 'yyyy-MM-dd' },
                { text: 'Punch In', dataField: 'punchIn', width: 180, cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                { text: 'Punch Out', dataField: 'punchOut', width: 180, cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                { text: 'Total Duration', dataField: 'totalDuration', width: 150, cellsalign: 'center' },
                { text: 'Extra Minutes', dataField: 'extraMinutes', width: 130, cellsalign: 'right' },
                { text: 'OnDuty Status', dataField: 'onDutyStatus', width: 130, cellsalign: 'right' },

                { text: 'OnDuty InTime', dataField: 'onDutyInTime', width: 130, cellsalign: 'right', cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                { text: 'OnDuty OutTime', dataField: 'onDutyOutTime', width: 130, cellsalign: 'right',cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                { text: 'OnDuty Hours', dataField: 'onDutyHours', width: 130, cellsalign: 'right' },
                { text: 'PlaceOfVisit', dataField: 'placeOfVisit', width: 130, cellsalign: 'right' },
                { text: 'PurposeOfVisit', dataField: 'purposeOfVisit', width: 150, cellsalign: 'right' }


            ]
        });
    }


});
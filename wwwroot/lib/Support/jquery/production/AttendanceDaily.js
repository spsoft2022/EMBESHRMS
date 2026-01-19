$(document).ready(function () {

    var ttheme = "";

    $("#fromdate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });
    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });

    $("#export").click(function () {
        $("#attendancegrid").jqxGrid('exportdata', 'xlsx', 'Daily Attendance');
    });

    // helper to safely read multiple possible column names from server object
    function getVal(obj, names) {
        if (!obj) return 0;
        for (var i = 0; i < names.length; i++) {
            var n = names[i];
            if (obj[n] !== undefined && obj[n] !== null) return obj[n];
        }
        return 0;
    }

    var attendanceSource = {
        datatype: "array",
        localdata: [],
        datafields: [
            { name: 'SNo', type: 'number' },
            { name: 'Date', type: 'string' },
            { name: 'totalEmployees', type: 'number' },
            { name: 'totalPresent', type: 'number' },
            { name: 'totalPresentOnRoll', type: 'number' },
            { name: 'totalPresentContract', type: 'number' },
            { name: 'totalAbsent', type: 'number' },
            { name: 'totalAbsentOnRoll', type: 'number' },
            { name: 'totalAbsentContract', type: 'number' }
        ]
    };

    var attendanceAdapter = new $.jqx.dataAdapter(attendanceSource);

    function loadAttendanceGrid() {
        $("#attendancegrid").jqxGrid({
            width: '100%',
            autoheight: true,
            source: attendanceAdapter,
            theme: 'base',
            pageable: true,
            columnsresize: true,
            columns: [
                { text: 'S.No', datafield: 'SNo', width: '5%' },
                { text: 'Date', datafield: 'Date', width: '10%' },
                { text: 'Total Employees', datafield: 'totalEmployees', width: '12%' },
                { text: 'Total Present', datafield: 'totalPresent', width: '12%' },
                { text: 'Present Employees (On Roll)', datafield: 'totalPresentOnRoll', width: '12%' },
                { text: 'Present Employees (Contract)', datafield: 'totalPresentContract', width: '12%' },
                { text: 'Total Absent', datafield: 'totalAbsent', width: '10%' },
                { text: 'Absent Employees (On Roll)', datafield: 'totalAbsentOnRoll', width: '12%' },
                { text: 'Absent Employees (Contract)', datafield: 'totalAbsentContract', width: '15%' }
            ]
        });
    }
    loadAttendanceGrid();

    // when date changes, call server and update grid
    $("#fromdate").on('change', function () {
        var d = $("#fromdate").jqxDateTimeInput('getDate');
        if (!d) return;

        // format as yyyy-MM-dd
        var yyyy = d.getFullYear();
        var mm = String(d.getMonth() + 1).padStart(2, '0');
        var dd = String(d.getDate()).padStart(2, '0');
        var formattedDate = yyyy + '-' + mm + '-' + dd;

        // call your controller (adjust url if controller is different)
        $.ajax({
            url: '/production/GetAttendanceSummaryByDate',
            method: 'GET',
            data: { LogDate: formattedDate },
            success: function (res) {
                // Debug: inspect server response shape in console
                console.log('attendance raw response:', res);

                var obj = null;
                if (!res) {
                    obj = null;
                } else if (Array.isArray(res)) {
                    obj = res.length > 0 ? res[0] : null;
                } else {
                    obj = res;
                }

                // build row WITH camelCase keys that match datafields
                var row = {
                    SNo: 1,
                    Date: formattedDate,
                    totalEmployees: parseInt(getVal(obj, ['TotalEmployees', 'Total_Employees', 'totalEmployees'])) || 0,
                    totalPresent: parseInt(getVal(obj, ['TotalPresent', 'Total_Present', 'totalPresent'])) || 0,
                    totalPresentOnRoll: parseInt(getVal(obj, ['TotalPresent_OnRoll', 'TotalPresentOnRoll', 'totalPresentOnRoll'])) || 0,
                    totalPresentContract: parseInt(getVal(obj, ['TotalPresent_Contract', 'TotalPresentContract', 'totalPresentContract'])) || 0,
                    totalAbsent: parseInt(getVal(obj, ['TotalAbsent', 'Total_Absent', 'totalAbsent'])) || 0,
                    totalAbsentOnRoll: parseInt(getVal(obj, ['TotalAbsent_OnRoll', 'TotalAbsentOnRoll', 'totalAbsentOnRoll'])) || 0,
                    totalAbsentContract: parseInt(getVal(obj, ['TotalAbsent_Contract', 'TotalAbsentContract', 'totalAbsentContract'])) || 0
                };

                // update localdata and notify adapter/grid
                attendanceSource.localdata = [row];
                attendanceAdapter = new $.jqx.dataAdapter(attendanceSource);
                attendanceAdapter.dataBind();                      // bind adapter
                $("#attendancegrid").jqxGrid('updatebounddata');  // refresh grid
            },
            error: function (xhr, status, err) {
                console.error('Error fetching attendance summary:', err);
                attendanceSource.localdata = [];
                attendanceAdapter = new $.jqx.dataAdapter(attendanceSource);
                attendanceAdapter.dataBind();
                $("#attendancegrid").jqxGrid('updatebounddata');
            }
        });
    });

    // optionally load today's data on page load:
    // $("#fromdate").jqxDateTimeInput('setDate', new Date());
    // $("#fromdate").trigger('change');

});

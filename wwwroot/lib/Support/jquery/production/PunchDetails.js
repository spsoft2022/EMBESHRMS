$(document).ready(function () {

    var ttheme = "";

    $("#fromdate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });
    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });

    $("#export").click(function () {
        $("#punchgrid").jqxGrid('exportdata', 'xlsx', 'Punch Details');
    });

    function showLoader() { $("#loader").show(); }
    function hideLoader() { $("#loader").hide(); }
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
            { name: 'employeeCode', type: 'string' },
            { name: 'deviceName', type: 'string' },
            { name: 'firstPunch', type: 'date' },
            { name: 'lastPunch', type: 'date' },
            { name: 'workedHours', type: 'number' },
            { name: 'extraHours', type: 'number' }
        ]
    };

    var attendanceAdapter = new $.jqx.dataAdapter(attendanceSource);

    function loadAttendanceGrid() {
        $("#punchgrid").jqxGrid({
            width: '100%',
            autoheight: true,
            theme: 'base',
            pageable: true,
            source: attendanceAdapter,
            columnsresize: true,
            pageable: true,
            sortable: true,
            columnsHeight: 30,
            filterable: true,
            showfilterrow: true,
            editable: false,
            autoshowfiltericon: true,
            enabletooltips: true,
            columns: [
                { text: 'Employee Code', datafield: 'employeeCode', width: '15%' },
                { text: 'Device Name', datafield: 'deviceName', width: '20%' },
                { text: 'First Punch', datafield: 'firstPunch', width: '20%', cellsformat: 'yyyy-MM-dd HH:mm' },
                { text: 'Last Punch', datafield: 'lastPunch', width: '20%', cellsformat: 'yyyy-MM-dd HH:mm' },
                { text: 'Worked Hours', datafield: 'workedHours', width: '12%' },
                { text: 'Extra Hours', datafield: 'extraHours', width: '13%' }
            ]
        });
    }
    loadAttendanceGrid();


    $("#fromdate").on('change', function () {
        var d = $("#fromdate").jqxDateTimeInput('getDate');
        if (!d) return;

        var yyyy = d.getFullYear();
        var mm = String(d.getMonth() + 1).padStart(2, '0');
        var dd = String(d.getDate()).padStart(2, '0');
        var formattedDate = yyyy + '-' + mm + '-' + dd;
        showLoader();

        $.ajax({
            url: '/production/GetDailyAttendance',  
            method: 'GET',
            data: { InputDate: formattedDate },
            success: function (res) {
                hideLoader();
                console.log("detailed attendance:", res);

                attendanceSource.localdata = res || [];
                attendanceAdapter = new $.jqx.dataAdapter(attendanceSource);
                attendanceAdapter.dataBind();
                $("#punchgrid").jqxGrid('updatebounddata');
            },
            error: function () {
                attendanceSource.localdata = [];
                attendanceAdapter = new $.jqx.dataAdapter(attendanceSource);
                attendanceAdapter.dataBind();
                $("#punchgrid").jqxGrid('updatebounddata');
            }
        });
    });


    

});

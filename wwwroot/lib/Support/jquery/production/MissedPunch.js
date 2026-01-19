$(document).ready(function () {
    ttheme = "darkblue";

    $("#empid, #time").jqxInput({ theme: ttheme, height: 30, width: 170 });

    $("#rdate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });
    $('#rdate').on('close', function (event) {
        var date = event.args.date;
        var formattedDate = $.jqx.dataFormat.formatdate(date, 'yyyy-MM-dd');
    });

    $("#save").jqxButton({ width: 100, height: 25, theme: ttheme });

    $("#save").on('click', function () {

        const empid = $("#empid").val();
        const rdate = $("#rdate").val();    
        const time = $("#time").val();      

        const direction = $("#direction").val() || "";
        const deviceName = $("#deviceName").val() || "";
        const deviceId = $("#deviceId").val() || 0;
        const serialNo = $("#serialNo").val() || "";

        if (!empid) {
            toastr.warning("Enter Employee Code");
            return;
        }

        if (!rdate) {
            toastr.warning("Select Date");
            return;
        }

        if (!time) {
            toastr.warning("Enter Time");
            return;
        }

        let sqlBatch = `
        INSERT INTO [HRMS_LINK].[HRMS].dbo.paralleldata
        (
            EmployeeCode,
            LogDateTime,
            LogDate,
            LogTime,
            Direction,
            DeviceName,
            DeviceID,
            SerialNo
        )
        VALUES
        (
            '${empid}',
            '${rdate} ${time}',    
            '${rdate}',            
            '${time}',            
            '${direction}',
            '${deviceName}',
            ${deviceId},
            '${serialNo}'
        );
    `;

        $.ajax({
            type: "POST",
            url: "/Common/GetExec",
            data: { Name: sqlBatch },
            success: function () {
                toastr.success("Inserted Successfully");
                setTimeout(function () {
                    window.location.reload();
                }, 1500);
            },
            error: function (xhr) {
                toastr.error("Insert failed: " + xhr.responseText);
            }
        });

    });


});
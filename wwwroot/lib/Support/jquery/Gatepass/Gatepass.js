$(document).ready(function () {

    var ttheme1 = "darkblue";

    /* -------------------- UI INITIALIZATION -------------------- */

    $("#clBalance, #elBalance, #coffBalance, #slBalance").jqxInput({
        height: 30,
        width: 220,
        theme: ttheme1
    });

    $("#empno").jqxInput({
        height: 30,
        width: 155,
        theme: ttheme1
    });

    $("#date").jqxDateTimeInput({
        width: '100%',
        height: 30,
        theme: ttheme1,
        formatString: "dd-MM-yyyy",
        disabled: true
    });

    $("#reason").jqxTextArea({
        height: 60,
        width: 1000,
        theme: ttheme1
    });

    $("#outTime, #inTime").jqxDateTimeInput({
        width: 130,
        height: 23,
        theme: ttheme1,
        formatString: 'HH:mm',
        showTimeButton: true,
        showCalendarButton: false
    });

    function formatDate(date) {
        if (!date) return "";
        return $.jqx.dataFormat.formatdate(date, 'dd-MM-yyyy');
    }

    function formatTime(date) {
        if (!date) return "";
        return $.jqx.dataFormat.formatdate(date, 'HH:mm');
    }

    /* -------------------- HALF DAY LOGIC -------------------- */

    $("#halfday").prop("disabled", true);
    $(".halfday-label").css("color", "#000");

    $("#save").css({
        "pointer-events": "none",
        "opacity": "0.4",
        "filter": "blur(0.5px)"
    });

    function checkHalfDay() {
        var inTimeVal = $("#inTime").jqxDateTimeInput('getDate');
        var outTimeVal = $("#outTime").jqxDateTimeInput('getDate');

        if (!inTimeVal || !outTimeVal) return;

        var diffHours = (outTimeVal - inTimeVal) / (1000 * 60 * 60);

        $("#halfday").prop("checked", diffHours >= 4);

        if (diffHours < 4) {
            $("#save").css({
                "pointer-events": "none",
                "opacity": "0.4",
                "filter": "blur(0.5px)"
            });
        } else {
            $("#save").css({
                "pointer-events": "auto",
                "opacity": "1",
                "filter": "none"
            });
        }
    }

    $("#inTime, #outTime").on('valueChanged', checkHalfDay);

    /* -------------------- DROPDOWNS -------------------- */

    $("#purpose").jqxDropDownList({
        width: 165,
        height: 30,
        theme: ttheme1,
        placeHolder: "Select",
        selectedIndex: -1,
        source: ["Personal", "Office Purpose"],
        filterable: true
    });

    $("#leaveType").jqxDropDownList({
        width: 155,
        height: 30,
        theme: ttheme1,
        placeHolder: "Select",
        source: ["Casual Leave", "Earned Leave", "Comp-off", "Sick Leave"],
        autoDropDownHeight: true,
        filterable: true
    });

    $("#leaveType").on('select', function (event) {

        if (!event.args) return;

        var leaveType = event.args.item.value;
        var balance = 0;

        if (leaveType === "Casual Leave") {
            balance = parseFloat($("#clBalance").text().replace("CL: ", "")) || 0;
        } else if (leaveType === "Sick Leave") {
            balance = parseFloat($("#slBalance").text().replace("SL: ", "")) || 0;
        } else if (leaveType === "Earned Leave") {
            balance = parseFloat($("#elBalance").text().replace("EL: ", "")) || 0;
        } else if (leaveType === "Comp-off") {
            balance = parseFloat($("#coffBalance").text().replace("Coff: ", "")) || 0;
        }

        if (balance <= 0) {
            toastr.error("You do not have sufficient " + leaveType + " balance.");
            $("#leaveType").jqxDropDownList('clearSelection');
        }
    });

    $("#shift").jqxDropDownList({
        width: 155,
        height: 30,
        theme: ttheme1,
        placeHolder: "Select",
        selectedIndex: -1,
        source: ["A", "B", "C", "General"],
        filterable: true
    });

    $('#save').click(function () {

        const visitDate = formatDate($("#date").jqxDateTimeInput('getDate'));
        const outTime = formatTime($("#outTime").jqxDateTimeInput('getDate'));
        const inTime = formatTime($("#inTime").jqxDateTimeInput('getDate'));

        const shift = $("#shift").val();
        const name = $("#name").text().trim();
        const empNo = $("#empno").val().trim();
        const desg = $("#desg").text().trim();
        const dept = $("#dept").text().trim();
        const purpose = $("#purpose").val();
        const reason = $("#reason").val().trim();
        const leaveType = $("#leaveType").jqxDropDownList('val');
        const halfDay = $('#halfday').is(':checked') ? 1 : 0;

        if (!visitDate || !outTime || !inTime || !shift || !name || !empNo ||
            !desg || !dept || !purpose || !leaveType || !reason) {
            toastr.error("Please fill all required details.");
            return;
        }

        function escapeSQL(value) {
            return "'" + (value + "").replace(/'/g, "''") + "'";
        }

        let sqlQuery =
            "EXEC InsertEmployeeVisit " +
            escapeSQL(visitDate) + ", " +
            escapeSQL(outTime) + ", " +
            escapeSQL(inTime) + ", " +
            escapeSQL(shift) + ", " +
            escapeSQL(name) + ", " +
            escapeSQL(empNo) + ", " +
            escapeSQL(desg) + ", " +
            escapeSQL(dept) + ", " +
            escapeSQL(purpose) + ", " +
            escapeSQL(reason) + ", " +
            halfDay + ", " +
            escapeSQL(leaveType);

        console.log("Generated SQL Query:", sqlQuery);

        $.ajax({
            url: '/Common/GatepassExec',
            type: 'POST',
            data: { Name: sqlQuery },
            success: function (data) {
                toastr.success("Record Saved", 'Success');

                // GET MULTIPLE EMAILS NOW
                GetEmail(empNo, function (emailList) {

                    if (!emailList || emailList.length === 0) {
                        console.error("No email returned, skipping email send.");
                        return;
                    }

                    const subjecth = "GatePass Approval";
                    const bodyh = `
                    <br/><br/>
                    Employee Number <strong>${empNo}</strong> has submitted the gate pass.<br/><br/>
                    Name: ${name}<br>
                    Department: ${dept}<br>
                    Purpose: ${purpose}<br>
                    Reason: ${reason}<br>
                    Out Time: ${outTime}<br>
                    In Time: ${inTime}<br><br>
                    Regards,<br/>
                    Team MES
                `;

                    // SEND TO ALL EMAILS
                    emailList.forEach(email => {
                        sendemail(email, bodyh, subjecth);
                    });
                });

                setTimeout(function () {
                    window.location.reload();
                }, 1000);
            },
            error: function (xhr, status, error) {
                toastr.error("Server error: " + error);
            }
        });
    });


    // ✅ UPDATED FUNCTION TO RETURN MULTIPLE EMAILS
    function GetEmail(empno, callback) {
        $.ajax({
            type: "POST",
            url: '/Gatepass/GetEmail',
            data: { name: empno },
            datatype: "json",
            success: function (response) {

                if (!response || response.length === 0) {
                    toastr.error("No email found.");
                    callback([]);
                    return;
                }

                // Get all email IDs from the response
                const emailList = response
                    .map(r => r.email)
                    .filter(e => e && e.trim() !== "");

                console.log("Emails returned:", emailList);

                callback(emailList);  // RETURN ALL EMAILS
            },
            error: function () {
                toastr.error("Could not fetch email data.");
                callback([]);
            }
        });
    }


    // SAME sendemail() - no change needed
    function sendemail(remail, body, subject) {
        $.ajax({
            type: "POST",
            url: "/Production/SendL1Email",
            data: {
                remail: remail,
                body: body,
                subject: subject
            },
            success: function (response) {
                console.log("Email response:", response);

                if (response && response.length > 0) {
                    response.forEach(function (row) {
                        if (row.RESULT) {
                            toastr.info("DB Result: " + row.RESULT);
                        }
                    });
                } else {
                    toastr.success("Email sent successfully to " + remail);
                }
            },
            error: function (xhr, status, error) {
                console.error("Error sending email:", error);
                toastr.error("Failed to send email.");
            }
        });
    }


    $('#empno').on('keydown', function (e) {

        if (e.keyCode === 13 || e.keyCode === 9) {
            e.preventDefault();

            var empId = $(this).val().trim();
            var username = $("#username").text().trim();

            if (!empId) return;

            $.ajax({
                url: '/production/GetEmployedetails',
                type: 'GET',
                data: { empId, username },
                success: function (response) {

                    $('#name').text(response.nameOfEmployee || 'Employee not found');
                    $('#desg').text(response.designation || '');
                    $('#dept').text(response.department || '');

                    $("#clBalance").text("CL: " + (response.cl || "0.00"));
                    $("#slBalance").text("SL: " + (response.sl || "0.00"));
                    $("#elBalance").text("EL: " + (response.el || "0.00"));
                    $("#coffBalance").text("C. OFF: " + (response.compoff || "0.00"));
                }
            });
        }
    });

});

$(document).ready(function () {



    // ============================
    // PAYROLL CALENDAR RESTRICTION
    // 26th of current month → 25th of next month
    // ============================
    function getPayrollPeriod() {
        const today = new Date();
        let start, end;

        // If today is 26th or later → current payroll month started on 26th of THIS month
        if (today.getDate() >= 26) {
            start = new Date(today.getFullYear(), today.getMonth(), 25);
            end = new Date(today.getFullYear(), today.getMonth() + 1, 25);
        } else {
            // Today is 1st–25th → we are still in previous payroll month
            start = new Date(today.getFullYear(), today.getMonth() - 1, 25);
            end = new Date(today.getFullYear(), today.getMonth(), 25);
        }

        // Normalize time to avoid timezone issues
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);

        return { start, end };
    }

    // Apply restriction to both From and To date pickers
    function applyPayrollDateRestriction() {
        const period = getPayrollPeriod();

        $("#fromdate, #todate").jqxDateTimeInput({
            min: period.start,
            max: period.end
        });

        // Also fix any already selected dates that might be outside range
        ["#fromdate", "#todate"].forEach(selector => {
            const current = $(selector).jqxDateTimeInput('getDate');
            if (current) {
                if (current < period.start) {
                    $(selector).jqxDateTimeInput('setDate', period.start);
                    toastr.warning("From/To date adjusted to current payroll start: " + $.jqx.dataFormat.formatdate(period.start, 'dd-MM-yyyy'));
                } else if (current > period.end) {
                    $(selector).jqxDateTimeInput('setDate', period.end);
                    toastr.warning("From/To date adjusted to current payroll end: " + $.jqx.dataFormat.formatdate(period.end, 'dd-MM-yyyy'));
                }
            }
        });

        // Optional: Show the allowed period to user
        $("#payrollInfo").text(
            "Allowed Leave Period: " +
            $.jqx.dataFormat.formatdate(period.start, 'dd MMM yyyy') + " to " +
            $.jqx.dataFormat.formatdate(period.end, 'dd MMM yyyy')
        );
    }


    applyPayrollDateRestriction();

    // Re-apply restriction whenever user opens the calendar (in case month changes)
    $("#fromdate, #todate").on('open', function () {
        applyPayrollDateRestriction();
    });

    // Re-apply when user manually types a date (rare but safe)
    $("#fromdate, #todate").on('valueChanged', function () {
        const period = getPayrollPeriod();
        const val = $(this).jqxDateTimeInput('getDate');

        if (val < period.start || val > period.end) {
            toastr.error("Selected date is outside current payroll month!");
            $(this).jqxDateTimeInput('setDate', period.start); // auto-correct
        }
    });
    var ttheme1 = "darkblue";

    // ============================
    // Initialize jQWidgets
    // ============================
    $("#clBalance, #elBalance, #coffBalance, #slBalance").jqxInput({
        height: 30,
        width: 220,
        theme: ttheme1
    });

    $("#clInput, #elInput, #coffInput, #slInput").jqxInput({
        height: 30,
        width: 203,
        theme: ttheme1
    });

    $("#date").jqxDateTimeInput({
        width: 220,
        height: 30,
        theme: ttheme1,
        value: new Date(),
        disabled: true
    });

    $("#fromdate, #todate").jqxDateTimeInput({
        width: 220,
        height: 30,
        theme: ttheme1,
        formatString: 'dd-MM-yyyy',
        showCalendarButton: true
    });

    // Session dropdowns for multi-day half days
    $("#fromSession, #toSession").jqxDropDownList({
        source: [
            { label: "Morning", value: "Morning" },
            { label: "Afternoon", value: "Afternoon" }
        ],
        width: 120,
        height: 30,
        placeHolder: "Select Session",
        theme: 'energyblue',
        selectedIndex: -1
    }).hide();

    // Single Session Dropdown – used only for same-day leave
    $("#singleSession").jqxDropDownList({
        source: [
            { label: "Full Day", value: "full" },
            { label: "Half Day - Morning", value: "morning" },
            { label: "Half Day - Afternoon", value: "afternoon" }
        ],
        width: 280,
        height: 35,
        theme: 'energyblue',
        selectedIndex: 0,
        placeHolder: "Choose session for single day leave"
    });

    $("#remarks").jqxTextArea({
        height: 60,
        width: 800,
        theme: ttheme1
    });

    $("#leaveType").jqxDropDownList({
        width: 220,
        height: 30,
        theme: ttheme1,
        placeHolder: "Select Leave Type",
        selectedIndex: -1,
        source: [
            "Casual Leave", "Earned Leave", "Comp-off", "Sick Leave",
            "EL/SL", "CL/C.OFF", "EL/C.OFF", "EL/CL", "SL/C.OFF"
        ],
        autoDropDownHeight: true,
        filterable: true
    });

    // ============================
    // Helper: Update multi-day session dropdown visibility
    // ============================
    function updateSessionDropdownVisibility() {
        const fromHalfChecked = $("#fromHalfDay").is(':checked');
        const toHalfChecked = $("#toHalfDay").is(':checked');

        if (fromHalfChecked) {
            $("#fromSession").show();
        } else {
            $("#fromSession").hide().jqxDropDownList('clearSelection');
        }

        if (toHalfChecked) {
            $("#toSession").show();
        } else {
            $("#toSession").hide().jqxDropDownList('clearSelection');
        }
    }

    // ============================
    // UI Update when dates change
    // ============================
    function updateLeaveUI() {
        const from = $("#fromdate").jqxDateTimeInput('getDate');
        const to = $("#todate").jqxDateTimeInput('getDate');

        // Reset basics
        $("#fromHalfContainer, #toHalfContainer").show();
        $("#singleSessionRow").hide();
        $("#fromSession, #toSession").hide().jqxDropDownList('clearSelection');

        if (!from || !to) {
            $("#numDays").text("0");
            return;
        }

        const sameDay = from.toDateString() === to.toDateString();

        if (sameDay) {
            // SAME DAY → Use singleSession dropdown
            $("#fromHalfContainer, #toHalfContainer").hide();
            $("#singleSessionRow").show();
            // Ensure half-day checkboxes are off in same-day mode
            $("#fromHalfDay, #toHalfDay").prop("checked", false);
            $("#fromSession, #toSession").hide().jqxDropDownList('clearSelection');
        } else {
            // MULTI-DAY → Use half-day checkboxes + session dropdowns
            $("#fromHalfContainer, #toHalfContainer").show();
            $("#singleSessionRow").hide();
            updateSessionDropdownVisibility();
        }

        calculateDays();
    }

    // ============================
    // Calculate total days (UI)
    // ============================
    function calculateDays() {
        const from = $("#fromdate").jqxDateTimeInput('getDate');
        const to = $("#todate").jqxDateTimeInput('getDate');

        if (!from || !to) {
            $("#numDays").text("0");
            return;
        }

        if (to < from) {
            toastr.error("To Date cannot be earlier than From Date");
            $("#numDays").text("0");
            return;
        }

        const sameDay = from.toDateString() === to.toDateString();
        let totalDays = 0;

        if (sameDay) {
            // Single-day mode: use singleSession dropdown
            const sel = $("#singleSession").jqxDropDownList('getSelectedItem');
            if (!sel || !sel.value) {
                $("#numDays").text("0");
                return;
            }
            totalDays = (sel.value === "full") ? 1.0 : 0.5;
        } else {
            // Multi-day mode with optional half days
            const fromHalfChecked = $("#fromHalfDay").is(':checked');
            const toHalfChecked = $("#toHalfDay").is(':checked');

            let current = new Date(from);
            const end = new Date(to);

            while (current <= end) {
                const isFirst = current.toDateString() === from.toDateString();
                const isLast = current.toDateString() === to.toDateString();

                let dayValue = 1;

                if (isFirst && fromHalfChecked) dayValue = 0.5;
                if (isLast && toHalfChecked) dayValue = 0.5;

                totalDays += dayValue;
                current.setDate(current.getDate() + 1);
            }
        }

        const display = totalDays % 1 === 0 ? totalDays : totalDays.toFixed(1);
        $("#numDays").text(display);
    }

    // ============================
    // Events – Dates & Sessions
    // ============================
    $("#fromdate, #todate").on('valueChanged', updateLeaveUI);

    $("#singleSession").on('select', function () {
        calculateDays();
    });

    $("#fromHalfDay, #toHalfDay").on('change', function () {
        updateSessionDropdownVisibility();
        calculateDays();
    });

    // Initial UI
    updateLeaveUI();

    // ============================
    // Leave Type → enable relevant inputs
    // ============================
    $("#leaveType").on('select', function (event) {
        if (!event.args) return;

        var type = event.args.item.label;
        var leaveInputs = ["#clInput", "#elInput", "#coffInput", "#slInput"];

        // Clear + disable all
        leaveInputs.forEach(function (selector) {
            var $input = $(selector);

            if ($input.data('jqxNumberInput') !== undefined) {
                $input.jqxNumberInput('val', null);
            } else if ($input.data('jqxInput')) {
                $input.val('');
            } else {
                $input.val('');
            }

            $input.prop("disabled", true);
            $input.trigger("change").trigger("input");
        });

        // Enable only relevant fields
        switch (type) {
            case "Casual Leave":
                $("#clInput").prop("disabled", false);
                break;
            case "Earned Leave":
                $("#elInput").prop("disabled", false);
                break;
            case "Comp-off":
                $("#coffInput").prop("disabled", false);
                break;
            case "Sick Leave":
                $("#slInput").prop("disabled", false);
                break;
            case "EL/SL":
                $("#elInput, #slInput").prop("disabled", false);
                break;
            case "CL/C.OFF":
                $("#clInput, #coffInput").prop("disabled", false);
                break;
            case "EL/C.OFF":
                $("#elInput, #coffInput").prop("disabled", false);
                break;
            case "EL/CL":
                $("#elInput, #clInput").prop("disabled", false);
                break;
            case "SL/C.OFF":
                $("#slInput, #coffInput").prop("disabled", false);
                break;
        }

        $(leaveInputs.join(', ')).filter(':enabled').first().focus();
    });

    // ============================
    // Extract balance safely
    // ============================
    function getBalance(text) {
        if (!text) return 0;
        var match = text.toString().match(/:\s*([\d.]+)/);
        return match ? parseFloat(match[1]) : 0;
    }

    // ============================
    // SAVE BUTTON
    // ============================
    $('#save').click(function () {
        var fromDate = $('#fromdate').jqxDateTimeInput('getDate');
        var toDate = $('#todate').jqxDateTimeInput('getDate');
        var requestDate = $("#date").jqxDateTimeInput('getDate');

        if (!requestDate || !fromDate || !toDate) {
            toastr.error("Please select Request Date, From Date, and To Date.");
            return;
        }

        if (toDate < fromDate) {
            toastr.error("To Date cannot be before From Date.");
            return;
        }

        var dateDiff = (toDate - fromDate) / (1000 * 60 * 60 * 24);
        var sameDay = fromDate.toDateString() === toDate.toDateString();

        var fromHalfChecked = $('#fromHalfDay').is(':checked');
        var toHalfChecked = $('#toHalfDay').is(':checked');

        var fromSessionItem = $('#fromSession').jqxDropDownList('getSelectedItem');
        var toSessionItem = $('#toSession').jqxDropDownList('getSelectedItem');
        var singleSessionItem = $('#singleSession').jqxDropDownList('getSelectedItem');

        var fromDateSession = null;
        var toDateSession = null;
        var expectedDays = 0;

        if (sameDay) {

            if (!singleSessionItem || !singleSessionItem.value) {
                toastr.error("Please choose session for single-day leave.");
                return;
            }

            if (singleSessionItem.value === "full") {
                expectedDays = 1.0;
                fromDateSession = null;
                toDateSession = null;
            }
            else if (singleSessionItem.value === "morning") {
                expectedDays = 0.5;
                fromDateSession = "Morning";
                toDateSession = null;
            }
            else if (singleSessionItem.value === "afternoon") {
                expectedDays = 0.5;
                fromDateSession = null;
                toDateSession = "Afternoon";
            }
        }
        else {
            // MULTI-DAY LOGIC
            let current = new Date(fromDate);
            const end = new Date(toDate);

            while (current <= end) {
                const isFirst = current.toDateString() === fromDate.toDateString();
                const isLast = current.toDateString() === toDate.toDateString();

                let dayValue = 1;

                if (isFirst && fromHalfChecked) {
                    if (!fromSessionItem || !fromSessionItem.value) {
                        toastr.error("Please select session for From Date");
                        return;
                    }
                    fromDateSession = fromSessionItem.value;
                    dayValue = 0.5;
                }

                if (isLast && toHalfChecked) {
                    if (!toSessionItem || !toSessionItem.value) {
                        toastr.error("Please select session for To Date");
                        return;
                    }
                    toDateSession = toSessionItem.value;
                    dayValue = 0.5;
                }

                expectedDays += dayValue;
                current.setDate(current.getDate() + 1);
            }
        }

        if (expectedDays <= 0) {
            toastr.error("Invalid leave duration. Check selections.");
            return;
        }

        // ⭐ FIX: NumDays must be NUMBER, not STRING
        var numDays = parseFloat(expectedDays.toFixed(1));

        // ⭐ FIX: Normalize session values (Morning / Afternoon)
        if (fromDateSession)
            fromDateSession = fromDateSession.charAt(0).toUpperCase() + fromDateSession.slice(1).toLowerCase();

        if (toDateSession)
            toDateSession = toDateSession.charAt(0).toUpperCase() + toDateSession.slice(1).toLowerCase();

        var leaveData = {
            EmployeeCode: $("#employeeCode").val().trim(),
            RequestDate: $.jqx.dataFormat.formatdate(requestDate, 'yyyy-MM-dd'),
            Name: $("#name").text().trim(),
            LeaveType: $("#leaveType").val(),
            Designation: $("#designation").text().trim(),
            Department: $("#department").text().trim(),
            FromDate: $.jqx.dataFormat.formatdate(fromDate, 'yyyy-MM-dd'),
            ToDate: $.jqx.dataFormat.formatdate(toDate, 'yyyy-MM-dd'),
            NumDays: numDays,  // ⭐ FIXED
            FromDateSession: fromDateSession,
            ToDateSession: toDateSession,
            ClBalance: getBalance($("#clBalance").text()),
            ElBalance: getBalance($("#elBalance").text()),
            CoffBalance: getBalance($("#coffBalance").text()),
            SlBalance: getBalance($("#slBalance").text()),
            ClApplied: parseFloat($("#clInput").val() || "0"),
            ElApplied: parseFloat($("#elInput").val() || "0"),
            CoffApplied: parseFloat($("#coffInput").val() || "0"),
            SlApplied: parseFloat($("#slInput").val() || "0"),
            Remarks: $("#remarks").val().trim()
        };

        // VALIDATIONS
        var missing = [];
        if (!leaveData.EmployeeCode) missing.push("Employee Code");
        if (!leaveData.LeaveType) missing.push("Leave Type");
        if (!leaveData.Name || leaveData.Name === "-" || leaveData.Name.includes("not found"))
            missing.push("Employee Name");
        if (!leaveData.Remarks) missing.push("Remarks");

        var totalApplied = leaveData.ClApplied + leaveData.ElApplied + leaveData.CoffApplied + leaveData.SlApplied;
        if (Math.abs(totalApplied - numDays) > 0.01) {
            toastr.error(`Total applied (${totalApplied}) must equal calculated days (${numDays})`);
            return;
        }

        if (missing.length > 0) {
            toastr.error("Please fill:\n• " + missing.join("\n• "));
            return;
        }

        // BALANCE VALIDATIONS
        if (leaveData.ClApplied > leaveData.ClBalance) { toastr.error("Insufficient CL balance"); return; }
        if (leaveData.ElApplied > leaveData.ElBalance) { toastr.error("Insufficient EL balance"); return; }
        if (leaveData.CoffApplied > leaveData.CoffBalance) { toastr.error("Insufficient Comp-off balance"); return; }
        if (leaveData.SlApplied > leaveData.SlBalance) { toastr.error("Insufficient SL balance"); return; }

        console.log("Submitting Leave Request:", leaveData);

        $.ajax({
            type: "POST",
            url: '/api/Leave/SaveLeaveRequest',
            contentType: "application/json",
            data: JSON.stringify(leaveData),
            success: function (res) {
                var msg = (res?.message || "").toString().trim();

                if (/error|rejected|duplicate|already|insufficient|not allowed|invalid|limit/i.test(msg)) {
                    var clean = msg.replace(/^Error:\s*|Leave request rejected:\s*/gi, '').trim();
                    toastr.error(clean || "Leave request failed.");
                }
                else if (res?.success === true || /success|applied/i.test(msg)) {
                    toastr.success(msg || "Leave applied successfully!");

                    getEmail(leaveData.EmployeeCode, function (approverEmails) {

                        if (!approverEmails || !Array.isArray(approverEmails) || approverEmails.length === 0) {
                            console.warn("No approver emails found → skipping notification");
                            toastr.info("Leave saved, but no approver email found.");
                            return;
                        }

                        const subject = "Leave Request For Approval";

                        const body = `
                    <br/><br/>
                    Employee Number <strong>${leaveData.EmployeeCode}</strong> has submitted a Leave Request.<br/><br/>
                    Name: ${leaveData.Name}<br/>
                    Department: ${leaveData.Department}<br/>
                    Reason: ${leaveData.Remarks}<br/>
                    Leave From Date: ${leaveData.FromDate}${leaveData.FromDateSession ? `<br/>From Session: ${leaveData.FromDateSession}` : ""}<br/>
                    Leave To Date: ${leaveData.ToDate}${leaveData.ToDateSession ? `<br/>To Session: ${leaveData.ToDateSession}` : ""}<br/><br/>
                    Regards,<br/>
                    Team MES
                    `.trim();

                        approverEmails.forEach(function (email) {
                            if (email && email.trim()) {
                                console.log("Sending leave notification →", email.trim());
                                sendEmail(email.trim(), body, subject);
                            }
                        });

                        toastr.success(`Leave applied & notification sent.`);
                    });
                }
            },
            error: function (xhr, status, error) {
                console.error("Error sending email:", error);
                toastr.error("Server error. Please try again.");
            }
        });
    });


    function sendEmail(remail, body, subject) {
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

    // Function to fetch employee email by employee number
    function getEmail(empNo, callback) {
        $.ajax({
            type: "POST",
            url: '/Common/GetEmail',
            data: { Name: empNo },
            dataType: "json",
            success: function (response) {
                if (!response || response.length === 0) {
                    toastr.warning("No approver email found for employee: " + empNo);
                    callback([]);               // ← return empty array
                    return;
                }

                // Extract ALL emails (there may be more than one)
                var approverEmails = response.map(function (row) {
                    return row.email;
                });

                console.log("Approver email(s) found:", approverEmails);
                callback(approverEmails);         // ← return ARRAY of emails
            },
            error: function (xhr, status, error) {
                console.error("AJAX error while fetching approver emails:", error);
                toastr.error("Could not fetch approver email(s).");
                callback([]);                     // ← return empty array on error
            }
        });
    }

    // ============================
    // Employee Code → Auto-fetch details
    // ============================
    $('#employeeCode').on('keydown', function (e) {
        if (e.keyCode === 13 || e.keyCode === 9) {  // Enter or Tab
            e.preventDefault();
            var empId = $(this).val().trim();
            var username = $("#username").text().trim();

            if (!empId) return;

            $.ajax({
                url: '/production/GetEmployedetails',
                type: 'GET',
                data: { empId: empId, username: username },
                success: function (response) {
                    if (response && response.nameOfEmployee) {
                        $('#name').text(response.nameOfEmployee);
                        $('#department').text(response.department || '');
                        $('#designation').text(response.designation || '');
                        $("#clBalance").text("CL: " + (response.cl || "0.00"));
                        $("#slBalance").text("SL: " + (response.sl || "0.00"));
                        $("#elBalance").text("EL: " + (response.el || "0.00"));
                        $("#coffBalance").text("C.OFF: " + (response.compoff || "0.00"));
                        $("#empImage").attr("src", response.imageUrl || "/images/default-user.png");
                        $("#empImageContainer").show();
                    } else {
                        toastr.info("Employee not found.");
                        $('#name, #department, #designation').text('-');
                        $("#clBalance, #slBalance, #elBalance, #coffBalance").text('');
                        $("#empImageContainer").hide();
                    }
                },
                error: function () {
                    toastr.error("Error fetching employee details.");
                }
            });
        }
    });

});

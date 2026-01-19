$(document).ready(function () {
    var ttheme1 = 'darkblue';

    // Initialize jqxInput
    $("#employeeId, #employeeName, #placeOfVisit, #purposeOfVisit, #contactNo").jqxInput({
        height: 30,
        width: 300,
        theme: ttheme1
    });


    $("#contactNo").on("input", function () {
        let original = this.value;
        let numericOnly = original.replace(/[^0-9]/g, "");

        // 1️⃣ If user typed a character → show toast once
        if (original !== numericOnly) {
            toastr.error("Only numbers are allowed.");
        }

        this.value = numericOnly;   // keep only numbers

        // 2️⃣ If more than 10 digits → show toast
        if (numericOnly.length > 10) {
            toastr.error("Contact number cannot be more than 10 digits.");
            this.value = numericOnly.substring(0, 10); // trim to 10 digits
        }
    });


     $("#date").jqxDateTimeInput({
        width: 220,
        height: 30,
        theme: ttheme1,
         formatString: 'yyyy-MM-dd',
        disabled:true
    });


    $("#date, #fromDate, #toDate").jqxDateTimeInput({
        width: 220,
        height: 30,
        theme: ttheme1,
        formatString: 'yyyy-MM-dd'
    });

    $('#numDays').text("1");

    $("#fromDate, #toDate").on('valueChanged', function () {
        var fromDate = $('#fromDate').jqxDateTimeInput('getDate');
        var toDate = $('#toDate').jqxDateTimeInput('getDate');

        if (!fromDate || !toDate) {
            $('#numDays').text("1");
            return;
        }

        var fromD = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
        var toD = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());

        if (fromD > toD) {
            toastr.error("From Date cannot be after To Date.");
            $('#numDays').text("1");
            return;
        }

        var diffMs = toD - fromD;
        var numberOfDays = diffMs / (1000 * 3600 * 24) + 1;

        $('#numDays').text(numberOfDays);
    });



    // Initialize jqxDateTimeInput widgets
    $("#inTime, #outTime").jqxDateTimeInput({
        width: 220,
        height: 30,
        theme: ttheme1,
        formatString: 'HH:mm',
        showTimeButton: true,
        showCalendarButton: false
    });

 
    let inTimeSet = false;
    let outTimeSet = false;

    $("#inTime").on('valueChanged', function () {
        inTimeSet = true;
        $('#noOfHours').text('--');   

        if (outTimeSet) {
            calculateHours();  
        }
    });

    $("#outTime").on('valueChanged', function () {
        outTimeSet = true;

        if (!inTimeSet) {
            $('#noOfHours').text('--');
            return;  
        }

        calculateHours();  
    });


    function calculateHours() {
        const outTime = $('#outTime').jqxDateTimeInput('getText');
        const inTime = $('#inTime').jqxDateTimeInput('getText');
        const noOfHours = document.getElementById('noOfHours');

        if (!outTime || !inTime) {
            noOfHours.innerText = "--";
            return;
        }

        const today = new Date().toISOString().split('T')[0];
        const formattedOutTime = outTime.length === 5 ? outTime + ":00" : outTime;
        const formattedInTime = inTime.length === 5 ? inTime + ":00" : inTime;

        const outDate = new Date(`${today}T${formattedOutTime}`);
        const inDate = new Date(`${today}T${formattedInTime}`);

        if (isNaN(outDate.getTime()) || isNaN(inDate.getTime())) {
            noOfHours.innerText = 'Invalid Time';
            return;
        }

        // Overnight logic (e.g., 23:00 → 02:00)
        if (outDate < inDate) {
            outDate.setDate(outDate.getDate() + 1);
        }

        const diffMs = outDate - inDate;
        const hours = Math.floor(diffMs / (1000 * 60 * 60));
        const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

        // ✅ Prevent 0 or negative hours
        if (hours === 0 && minutes === 0) {
            toastr.error("Out Time and In Time cannot be the same.");
            noOfHours.innerText = "--";
            return;
        }

        noOfHours.innerText = `${hours}h ${minutes}m`;
    }




    $("#remarks").jqxTextArea({ height: 50, width: 950, theme: ttheme1 });

  

  

    $('#save').click(function () {

        const date = $("#date").val();
        const employeeId = $("#employeeId").val().trim();
        const employeeName = $("#employeeName").text().trim();
        const designation = $("#designation").text().trim();
        const department = $("#department").text().trim();
        const placeOfVisit = $("#placeOfVisit").val().trim();
        const purposeOfVisit = $("#purposeOfVisit").val().trim();
        const outTime = $("#outTime").val();
        const inTime = $("#inTime").val();
        const noOfHours = parseFloat($("#noOfHours").text().trim());
        const outStationDutyFrom = $.jqx.dataFormat.formatdate($("#fromDate").val(), 'yyyy-MM-dd');
        const outStationDutyTo = $.jqx.dataFormat.formatdate($("#toDate").val(), 'yyyy-MM-dd');
        const noOfDays = parseInt($("#numDays").text().trim());
        const contactNo = $("#contactNo").val().trim();
        const remarks = $("#remarks").val().trim();

        if (!employeeId || !date || !employeeName || !designation || !department ||
            !placeOfVisit || !purposeOfVisit || !outTime || !inTime || !noOfHours ||
            !contactNo || !outStationDutyFrom || !outStationDutyTo || !remarks || !noOfDays) {

            toastr.error("Please fill all required details.");
            return;
        }

        function escapeSQL(value) {
            return "'" + (value + "").replace(/'/g, "''") + "'";
        }

        let sqlQuery = `EXEC InsertOnDutyDetails 
        ${escapeSQL(date)},
        ${escapeSQL(employeeId)},       
        ${escapeSQL(employeeName)},
        ${escapeSQL(designation)},
        ${escapeSQL(department)},
        ${escapeSQL(placeOfVisit)},
        ${escapeSQL(purposeOfVisit)},
        ${escapeSQL(outTime)},
        ${escapeSQL(inTime)},
        ${noOfHours},
        ${escapeSQL(outStationDutyFrom)},
        ${escapeSQL(outStationDutyTo)},
        ${noOfDays},
        ${escapeSQL(contactNo)},
        ${escapeSQL(remarks)};`;

        console.log("Generated SQL Query:", sqlQuery);

        $.ajax({
            type: "POST",
            url: "/Common/OndutyExec",
            data: { Name: sqlQuery },

            success: function (response) {
                console.log("Response:", response);

                if (!response || response.length === 0) {
                    toastr.error("Unexpected server response.");
                    return;
                }

                var result = response[0];

                // ❌ ERROR from SP → show toast
                if (result.status === "error") {
                    toastr.error(result.message);
                    return;
                }

                // ✅ SUCCESS SAVE
                if (result.status === "success") {
                    toastr.success(result.message);

                    // ============= EMAIL SENDING LOGIC (ADDED FROM YOUR REFERENCE) ==================

                    GetEmail(employeeId, function (emailList) {

                        if (!emailList || emailList.length === 0) {
                            console.error("No email returned, skipping email send.");
                            return;
                        }

                        const subject = "On-Duty Application Submitted";

                        const body = `
                        <br/><br/>
                        Employee Number <strong>${employeeId}</strong> has submitted an On-Duty request.<br/><br/>

                        <strong>Employee Name:</strong> ${employeeName}<br>
                        <strong>Department:</strong> ${department}<br>
                        <strong>Designation:</strong> ${designation}<br><br>

                        <strong>Place of Visit:</strong> ${placeOfVisit}<br>
                        <strong>Purpose:</strong> ${purposeOfVisit}<br>
                        <strong>Out Time:</strong> ${outTime}<br>
                        <strong>In Time:</strong> ${inTime}<br>
                        <strong>No. of Hours:</strong> ${noOfHours}<br><br>

                        <strong>Outstation From:</strong> ${outStationDutyFrom}<br>
                        <strong>Outstation To:</strong> ${outStationDutyTo}<br>
                        <strong>No of Days:</strong> ${noOfDays}<br><br>

                        <strong>Contact No:</strong> ${contactNo}<br>
                        <strong>Remarks:</strong> ${remarks}<br><br>

                        Regards,<br/>
                        Team MES
                    `;

                        // SEND TO ALL EMAILS
                        emailList.forEach(email => {
                            sendemail(email, body, subject);
                        });

                    });

                    // REFRESH PAGE
                    setTimeout(() => window.location.reload(), 1000);
                }
            },

            error: function (xhr) {
                toastr.error("Server error: " + xhr.responseText);
            }
        });

    });




function GetEmail(empId, callback) {
        $.ajax({
            type: "POST",
            url: '/common/GetEmail',
            data: { name: empId },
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

    $('#employeeId').on('keydown', function (e) {
        if (e.keyCode === 13 || e.keyCode === 9) {
            e.preventDefault();
            var empId = $(this).val();
            var username = $("#username").text().trim(); 

            if (empId.trim() !== '') {
                $.ajax({
                    url: '/production/GetEmployedetails',
                    type: 'GET',
                    data: {
                        empId: empId,
                        username: username
                    },

                    success: function (response) {
                        console.log('Response from backend:', response);
                        if (response) {
                            $('#employeeName').text(response.nameOfEmployee || '');
                            $('#department').text(response.department || '');
                            $('#designation').text(response.designation || '');
                           
                        } else {
                            $('#name').text('Employee not found');
                            $('#department,#designation').text('');
                        }
                    },
                    error: function () {
                        $('#employeeName').text('Error fetching name');
                        $('#department, #designation').text('');
                    }
                });
            }
        }
    });


});
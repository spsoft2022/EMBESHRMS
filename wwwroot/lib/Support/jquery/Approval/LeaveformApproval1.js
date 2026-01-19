$(document).ready(function () {

    const ttheme = "darkblue";

    $('a[data-bs-toggle="tab"][href="#approvedTab"]').on('click', function () {
        console.log('Approved PO tab clicked.');
        Approvereq();
    });


    $('a[data-bs-toggle="tab"][href="#rejectedTab"]').on('click', function () {
        console.log('Rejected PR tab clicked.');

        Rejectedreq();
    });

    $('.nav-link').on('click', function (e) {
        e.preventDefault();

        $('.nav-link').removeClass('active');
        $('.tab-pane').removeClass('show active');

        $(this).addClass('active');
        const targetTab = $(this).attr('href');
        $(targetTab).addClass('show active');
    });

    ponumber();
    function ponumber() {


        var source = {
            datatype: "xml",
            datafields: [

                { name: 'displaymember', type: 'string' },
                { name: 'valmember', type: 'string' },



            ],
            async: false,
            record: 'dropdownData',
            url: '/Masters/GetReqid',

        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        $("#lottest").jqxDropDownList({
            source: dataAdapter, displayMember: "displaymember", valueMember: "displaymember", width: '100%', height: 30, theme: ttheme, placeHolder: "Select", checkboxes: false, filterable: true
        });



    }


    $("#approve").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#reject").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#exportApprove").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#exportReject").jqxButton({ width: 100, height: 25, theme: ttheme });

    $("#export").click(function () {
        $("#poreq").jqxGrid('exportdata', 'xlsx', 'OnDuty Waiting for Approval');

    });
    $("#exportApprove").click(function () {
        $("#Apprreq").jqxGrid('exportdata', 'xlsx', 'OnDuty Approved');
    });
    $("#exportReject").click(function () {
        $("#Rejreq").jqxGrid('exportdata', 'xlsx', 'OnDuty Rejected');
    });



    $("#approve").on('click', function () {

        const selectedRowIndexes = $("#poreq").jqxGrid("getselectedrowindexes");

        if (selectedRowIndexes.length === 0) {
            toastr.error("No rows selected for approval");
            return;
        }

        // Collect document numbers
        const selectedDocNumbers = selectedRowIndexes
            .map(i => {
                const rowData = $("#poreq").jqxGrid("getrowdata", i);
                return rowData ? rowData.documentNumber : null;
            })
            .filter(x => x);

        if (selectedDocNumbers.length === 0) {
            toastr.error("No valid Document Numbers found for approval.");
            return;
        }

        const docNumbersString = selectedDocNumbers.join(",");

        $.ajax({
            type: "POST",
            url: "/Common/ApproveLeaveRequests",
            data: { documentNumbers: docNumbersString },

            success: function (response) {
                const result = response[0];
                const status = result.success || result.Success;

                if (status === 'approved') {
                    toastr.success("Selected rows approved successfully.", "Success");

                    const cleanDocNumbers = selectedDocNumbers.join(", ");

                    const subjecth = "Leave Request For Approval";
                    const bodyh = `
                    <br/><br/>
                    The following Leave Request document(s) have been approved by L1:<br/><br/>
                    <strong>${cleanDocNumbers}</strong><br/><br/>
                    Regards,<br/>
                    Team MES
                `;

                    sendemail("ravinder@embedits.com", bodyh, subjecth);


                    setTimeout(function () {
                        window.location = "/Approval/LeaveFormApproval1";
                    }, 1500);
                }
                else if (status === 'already_approved') {
                    toastr.warning("Selected rows are already approved.");
                }
                else if (status === 'rejected') {
                    toastr.error("Selected rows are already rejected. Approval not allowed.");
                }
            },

            error: function (xhr, status, error) {
                console.error("Approval error:", error);
                toastr.error("An error occurred during approval.");
            }
        });

    });


    function sendemail(remail, body, subject) {
        $.ajax({
            type: "POST",
            url: "/Production/SendComEmailtest",
            data: {
                remail: remail,
                body: body,
                subject: subject
            },
            success: function (response) {
                console.log("Email response:", response);

                if (response && response.length > 0) {
                    // Loop through DB results if multiple rows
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



    $("#reject").on('click', function () {

        const selectedRowIndexes = $("#poreq").jqxGrid("getselectedrowindexes");

        if (selectedRowIndexes.length === 0) {
            toastr.error("No rows selected for rejection");
            return;
        }

        // Extract document numbers
        const selectedDocNumbers = selectedRowIndexes
            .map(i => {
                const rowData = $("#poreq").jqxGrid("getrowdata", i);
                return rowData ? rowData.documentNumber : null;
            })
            .filter(x => x);

        if (selectedDocNumbers.length === 0) {
            toastr.error("No valid Document Numbers found for rejection.");
            return;
        }

        const docNumbersString = selectedDocNumbers.join(",");

        $.ajax({
            type: "POST",
            url: "/Common/RejectLeaveRequest",   // controller method
            data: { documentNumbers: docNumbersString },

            success: function (response) {
                const result = response[0];
                const status = result.success || result.Success;

                if (status === 'rejected') {
                    toastr.success("Selected rows rejected successfully.", "Success");

                    setTimeout(function () {
                        window.location = "/Approval/LeaveFormApproval1";
                    }, 1500);
                }
                else if (status === 'already_approved') {
                    toastr.warning("Selected rows are already approved. Rejection not allowed.");
                }
                else if (status === 'already_rejected') {
                    toastr.warning("Selected rows are already rejected.");
                }
            },

            error: function (xhr, status, error) {
                console.error("Rejection error:", error);
                toastr.error("An error occurred during rejection.");
            }
        });

    });



 



    $('#approve, #reject, #export').css('display', 'inline-block');



    $('#poreq').on('bindingcomplete', function () {

        $('#approve').css('display', 'inline-block');
        $('#reject').css('display', 'inline-block');
        $('#export').css('display', 'inline-block');
    });
    $('#Apprreq').on('bindingcomplete', function () {

        $('#export').css('display', 'inline-block');
    });
    $('#Rejreq').on('bindingcomplete', function () {

        $('#export').css('display', 'inline-block');
    });




    $('#lottest').on('blur', function () {
        const docnum = $(this).val().trim();
        console.log(docnum)
        if (docnum) {
            $('#poreq').show();
            popmat(docnum);
            $('#poreq').jqxGrid('autoresizecolumns');
        } else {
            $('#poreq').hide();
        }
    });



    $("#export").click(function () {
        $("#poreq").jqxGrid('exportdata', 'xlsx', 'PR Waiting for Approval');
    });




    $('#poreq').jqxGrid('setcolumnproperty', -1, 'pinned', true);

    function popmat(docnum) {
        const source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'employeeCode', type: 'string' },
                { name: 'requestDate', type: 'date' },
                { name: 'name', type: 'string' },
                { name: 'leaveType', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'cLleaves', type: 'string' },
                { name: 'eLleaves', type: 'string' },
                { name: 'coffleaves', type: 'string' },
                { name: 'sLleaves', type: 'string' },
                { name: 'fromDate', type: 'date' },
                { name: 'toDate', type: 'date' },
                { name: 'numDays', type: 'int' },
                { name: 'clBalance', type: 'number' },
                { name: 'elBalance', type: 'number' },
                { name: 'coffBalance', type: 'number' },
                { name: 'slBalance', type: 'number' },
                { name: 'remarks', type: 'string' },
                { name: 'l1status', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'documentNumber', type: 'string' },

            ],
            async: false,
            url: '/production/GetLeaveform1',
            data: {
                docnum: docnum,
                style: "full",
                maxRows: 50,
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

        $('#poreq').jqxGrid({
            width: '100%',
            theme: ttheme,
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
            selectionmode: 'checkbox',
            rowsheight: 35,
            columns: [
                { datafield: 'id', text: 'ID', width: 150, cellsalign: 'left' },

                { datafield: 'employeeCode', text: 'Employee Code', width: 150, cellsalign: 'left' },
                { datafield: 'requestDate', text: 'Request Date', width: 250, cellsalign: 'left' },
                { datafield: 'name', text: 'Name', width: 250, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'leaveType', text: 'Leave Type', width: 150, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 150, cellsalign: 'left' },
                { datafield: 'fromDate', text: 'FromDate', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'toDate', text: 'ToDate', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'numDays', text: 'Number Of Days', width: 150, cellsalign: 'left' },
                { datafield: 'clBalance', text: 'Casual Balance', width: 150, cellsalign: 'left' },
                { datafield: 'elBalance', text: 'Emergency leave Balance', width: 150, cellsalign: 'left' },
                { datafield: 'coffBalance', text: 'Comp off Balance', width: 150, cellsalign: 'left' },
                { datafield: 'slBalance', text: 'Sick Leave Balance', width: 150, cellsalign: 'left' },
                { datafield: 'cLleaves', text: 'Casual Leaves', width: 150, cellsalign: 'left' },
                { datafield: 'eLleaves', text: 'Emergency Leaves', width: 150, cellsalign: 'left' },
                { datafield: 'coffleaves', text: 'Compansate Leaves', width: 150, cellsalign: 'left' },
                { datafield: 'sLleaves', text: 'Sick Leaves', width: 150, cellsalign: 'left' },
                { datafield: 'remarks', text: 'Remarks', width: 150, cellsalign: 'left' },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, cellsalign: 'left', hidden: true },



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


            ],
        });
    }



    function Approvereq() {
        var empId = document.getElementById('username').innerText.trim();
        console.log("empId from page:", empId);

        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'employeeCode', type: 'string' },
                { name: 'requestDate', type: 'date' },
                { name: 'name', type: 'string' },
                { name: 'leaveType', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'fromDate', type: 'date' },
                { name: 'toDate', type: 'date' },
                { name: 'numDays', type: 'int' },
                { name: 'clBalance', type: 'number' },
                { name: 'elBalance', type: 'number' },
                { name: 'coffBalance', type: 'number' },
                { name: 'slBalance', type: 'number' },
                { name: 'remarks', type: 'string' },
                { name: 'l1status', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'documentNumber', type: 'string' },





            ],
            async: false,
            data: { empId: empId }, 
            url: '/production/GetApproveleave1',
            dataType: 'json',
            contentType: 'application/json; charset=utf-8',
            type: 'GET',
        };

        var dataAdapter = new $.jqx.dataAdapter(source);

        $('#Apprreq').jqxGrid({
            width: '100%',
            theme: ttheme,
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
                { datafield: 'id', text: 'ID', width: 150, cellsalign: 'left' },

                { datafield: 'employeeCode', text: 'Employee Code', width: 150, cellsalign: 'left' },
                { datafield: 'requestDate', text: 'Request Date', width: 250, cellsalign: 'left' },
                { datafield: 'name', text: 'Name', width: 250, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'leaveType', text: 'Leave Type', width: 150, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 150, cellsalign: 'left' },
                { datafield: 'fromDate', text: 'FromDate', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'toDate', text: 'ToDate', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'numDays', text: 'Number Of Days', width: 150, cellsalign: 'left' },
                { datafield: 'clBalance', text: 'Casual Balance', width: 150, cellsalign: 'left' },
                { datafield: 'elBalance', text: 'Emergency leave Balance', width: 150, cellsalign: 'left' },
                { datafield: 'coffBalance', text: 'Comp off Balance', width: 150, cellsalign: 'left' },
                { datafield: 'slBalance', text: 'Sick Leave Balance', width: 150, cellsalign: 'left' },
                { datafield: 'remarks', text: 'Remarks', width: 150, cellsalign: 'left' },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, cellsalign: 'left', hidden: true },





            ]
        });
    }


    function Rejectedreq() {


        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'employeeCode', type: 'string' },
                { name: 'requestDate', type: 'date' },
                { name: 'name', type: 'string' },
                { name: 'leaveType', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'fromDate', type: 'date' },
                { name: 'toDate', type: 'date' },
                { name: 'numDays', type: 'int' },
                { name: 'clBalance', type: 'number' },
                { name: 'elBalance', type: 'number' },
                { name: 'coffBalance', type: 'number' },
                { name: 'slBalance', type: 'number' },
                { name: 'remarks', type: 'string' },
                { name: 'l1status', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'documentNumber', type: 'string' },
            ],
            async: false,
            url: '/production/Getl1leavereject',
            dataType: 'json',
            contentType: 'application/json; charset=utf-8',
            type: 'GET',
        };

        var dataAdapter = new $.jqx.dataAdapter(source, {
            loadComplete: function (records) {
                console.log("Rejectedreq - parsed JSON:", records);
            },
            loadError: function (xhr, status, error) {
                console.error("Rejectedreq - loadError:", status, error, xhr.responseText);
            }
        });


        $('#Rejreq').jqxGrid({
            width: '100%',
            theme: ttheme,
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
                { datafield: 'id', text: 'ID', width: 150, cellsalign: 'left' },

                { datafield: 'employeeCode', text: 'Employee Code', width: 150, cellsalign: 'left' },
                { datafield: 'requestDate', text: 'Request Date', width: 250, cellsalign: 'left' },
                { datafield: 'name', text: 'Name', width: 250, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'leaveType', text: 'Leave Type', width: 150, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 150, cellsalign: 'left' },
                { datafield: 'fromDate', text: 'FromDate', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'toDate', text: 'ToDate', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'numDays', text: 'Number Of Days', width: 150, cellsalign: 'left' },
                { datafield: 'clBalance', text: 'Casual Balance', width: 150, cellsalign: 'left' },
                { datafield: 'elBalance', text: 'Emergency leave Balance', width: 150, cellsalign: 'left' },
                { datafield: 'coffBalance', text: 'Comp off Balance', width: 150, cellsalign: 'left' },
                { datafield: 'slBalance', text: 'Sick Leave Balance', width: 150, cellsalign: 'left' },
                { datafield: 'remarks', text: 'Remarks', width: 150, cellsalign: 'left' },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, cellsalign: 'left', hidden: true },



            ]
        });
    }

});


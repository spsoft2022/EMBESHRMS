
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
            url: '/Masters/GetDocnumber',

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

        const selectedDocNumbers = selectedRowIndexes
            .map(i => {
                const rowData = $("#poreq").jqxGrid("getrowdata", i);
                return rowData?.documentNumber;
            })
            .filter(Boolean);


        if (selectedDocNumbers.length === 0) {
            toastr.error("No valid Document Numbers found for approval.");
            return;
        }

        $.ajax({
            type: "POST",
            url: "/Common/ApproveOnduty",
            data: {
                documentNumbers: selectedDocNumbers.join(",")
            },

            success: function (response) {

                const result = response[0];
                const status = result.success || result.Success;   // handle both cases

                if (status === 'approved') {
                    toastr.success("Selected rows approved successfully.", "Success");

                    const cleanDocNumbers = selectedDocNumbers.join(", ");

                    const subjecth = "OnDuty Approval";
                    const bodyh = `
                <br/><br/>
                The following OnDuty document(s) have been approved by L1:<br/><br/>
                <strong>${cleanDocNumbers}</strong><br/><br/>
                Regards,<br/>
                Team MES
            `;

                sendemail("ravinder@embedits.com", bodyh, subjecth);
                    

                    setTimeout(function () {
                        window.location = "/Approval/OnDutyApproval1";
                    }, 2000);
                }
                else if (status === 'already_approved') {
                    toastr.warning("Selected rows are already approved.");
                }
                else if (status === 'rejected') {
                    toastr.error("Selected rows were already rejected. Approval not allowed.");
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

        const selectedDocNumbers = selectedRowIndexes
            .map((rowIndex) => {
                const rowData = $("#poreq").jqxGrid("getrowdata", rowIndex);
                return rowData.documentNumber;   // only value, NO quotes
            })
            .filter(doc => doc);

        if (selectedDocNumbers.length === 0) {
            toastr.error("No valid Document Numbers found for rejection.");
            return;
        }

        $.ajax({
            type: "POST",
            url: "/Common/RejectOnduty",
            data: {
                documentNumbers: selectedDocNumbers.join(",")  // GP001,GP002,GP003
            },
            success: function (response) {
                const result = response[0];

                if (result.success === 'rejected') {
                    toastr.success("Selected rows rejected successfully.", "Success");
                    setTimeout(function () {
                        window.location = "/Approval/GatepassApproval1";
                    }, 2000);
                }
                else if (result.success === 'already_approved') {
                    toastr.warning("Selected rows are already approved. Rejection not allowed.");
                }
                else if (result.success === 'already_rejected') {
                    toastr.warning("Selected rows are already rejected.");
                }
            },
            error: function () {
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
                { name: 'employeeId', type: 'string' },
                { name: 'employeeName', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'placeOfVisit', type: 'string' },
                { name: 'purposeOfVisit', type: 'string' },
                { name: 'outTime', type: 'time' },
                { name: 'inTime', type: 'time' },
                { name: 'noOfHours', type: 'number' },
                { name: 'outStationDutyFrom', type: 'date' },
                { name: 'outStationDutyTo', type: 'date' },
                { name: 'noOfDays', type: 'int' },
                { name: 'contactNo', type: 'string' },
                { name: 'remarks', type: 'string' },
                { name: 'l1status', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'documentNumber', type: 'string' },

               
                
            ],
            async: false,
            url: '/production/GetOnduty',
            data: {
                docnum: JSON.stringify(docnum),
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
                { datafield: 'id', text: 'ID', width: 150, cellsalign: 'left'},

                { datafield: 'employeeId', text: 'Employee ID', width: 150, cellsalign: 'left' },
                { datafield: 'employeeName', text: 'Employee Name', width: 250, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 250, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'placeOfVisit', text: 'Place Of Visit', width: 150, cellsalign: 'left' },
                { datafield: 'purposeOfVisit', text: 'Purpose Of Visit', width: 150, cellsalign: 'left' },
                { datafield: 'outTime', text: 'Out Time', width: 150, cellsalign: 'left', cellsformat: 'HH:mm' },
                { datafield: 'inTime', text: 'IN Time', width: 150, cellsalign: 'left', cellsformat: 'HH:mm' },
                { datafield: 'noOfHours', text: 'Number Of Hours', width: 150, cellsalign: 'left' },
                { datafield: 'outStationDutyFrom', text: 'From Date', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'outStationDutyTo', text: 'To Date', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'noOfDays', text: 'Number Of Days', width: 150, cellsalign: 'left' },
                { datafield: 'contactNo', text: 'Contact Number', width: 150, cellsalign: 'left' },
                { datafield: 'remarks', text: 'Remarks', width: 150, cellsalign: 'left' },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, cellsalign: 'left', hidden:true},

                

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
                    { name: 'employeeId', type: 'string' },
                    { name: 'employeeName', type: 'string' },
                    { name: 'designation', type: 'string' },
                    { name: 'department', type: 'string' },
                    { name: 'placeOfVisit', type: 'string' },
                    { name: 'purposeOfVisit', type: 'string' },
                    { name: 'outTime', type: 'time' },
                    { name: 'inTime', type: 'time' },
                    { name: 'noOfHours', type: 'number' },
                    { name: 'outStationDutyFrom', type: 'date' },
                    { name: 'outStationDutyTo', type: 'date' },
                    { name: 'noOfDays', type: 'int' },
                    { name: 'contactNo', type: 'string' },
                    { name: 'remarks', type: 'string' },
                    //{ name: 'l1status', type: 'string' },
                    //{ name: 'l2status', type: 'string' },




            ],
            async: false,
            data: { empId: empId }, 
            url: '/production/GetApprovel1',
            dataType: 'json',
            contentType: 'application/json; charset=utf-8',
            type: 'GET',
        };

        var dataAdapter = new $.jqx.dataAdapter(source, {
            loadComplete: function (records) {
                console.log("Loaded records:", records); // ✅ See what you received
            },
            loadError: function (xhr, status, error) {
                console.error("Data load error:", status, error);
                console.log(xhr.responseText);
            }
        });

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

                { datafield: 'employeeId', text: 'Employee ID', width: 150, cellsalign: 'left' },
                { datafield: 'employeeName', text: 'Employee Name', width: 250, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 250, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'placeOfVisit', text: 'Place Of Visit', width: 150, cellsalign: 'left' },
                { datafield: 'purposeOfVisit', text: 'Purpose Of Visit', width: 150, cellsalign: 'left' },
                { datafield: 'outTime', text: 'Out Time', width: 150, cellsalign: 'left', cellsformat: 'HH:mm' },
                { datafield: 'inTime', text: 'IN Time', width: 150, cellsalign: 'left', cellsformat: 'HH:mm' },
                { datafield: 'noOfHours', text: 'Number Of Hours', width: 150, cellsalign: 'left' },
                { datafield: 'outStationDutyFrom', text: 'From Date', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'outStationDutyTo', text: 'To Date', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'noOfDays', text: 'Number Of Days', width: 150, cellsalign: 'left' },
                { datafield: 'contactNo', text: 'Contact Number', width: 150, cellsalign: 'left' },
                { datafield: 'remarks', text: 'Remarks', width: 150, cellsalign: 'left' },



            ]
        });
    }


    function Rejectedreq() {


        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'employeeId', type: 'string' },
                { name: 'employeeName', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'placeOfVisit', type: 'string' },
                { name: 'purposeOfVisit', type: 'string' },
                { name: 'outTime', type: 'time' },
                { name: 'inTime', type: 'time' },
                { name: 'noOfHours', type: 'number' },
                { name: 'outStationDutyFrom', type: 'date' },
                { name: 'outStationDutyTo', type: 'date' },
                { name: 'noOfDays', type: 'int' },
                { name: 'contactNo', type: 'string' },
                { name: 'remarks', type: 'string' },

            ],
            async: false,
            url: '/production/Getl1reject',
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

                { datafield: 'employeeId', text: 'Employee ID', width: 150, cellsalign: 'left' },
                { datafield: 'employeeName', text: 'Employee Name', width: 250, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 250, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'placeOfVisit', text: 'Place Of Visit', width: 150, cellsalign: 'left' },
                { datafield: 'purposeOfVisit', text: 'Purpose Of Visit', width: 150, cellsalign: 'left' },
                { datafield: 'outTime', text: 'Out Time', width: 150, cellsalign: 'left', cellsformat: 'HH:mm' },
                { datafield: 'inTime', text: 'IN Time', width: 150, cellsalign: 'left', cellsformat: 'HH:mm' },
                { datafield: 'noOfHours', text: 'Number Of Hours', width: 150, cellsalign: 'left' },
                { datafield: 'outStationDutyFrom', text: 'From Date', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'outStationDutyTo', text: 'To Date', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'noOfDays', text: 'Number Of Days', width: 150, cellsalign: 'left' },
                { datafield: 'contactNo', text: 'Contact Number', width: 150, cellsalign: 'left' },
                { datafield: 'remarks', text: 'Remarks', width: 150, cellsalign: 'left' },


            ]
        });
    }

});


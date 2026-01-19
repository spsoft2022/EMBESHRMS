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
            url: '/Masters/GatepasssDocnumber2',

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
        $("#Gatepassreq").jqxGrid('exportdata', 'xlsx', 'Gate pass Waiting for Approval');

    });
    $("#exportApprove").click(function () {
        $("#Apprreq").jqxGrid('exportdata', 'xlsx', 'Gate pass Approved');
    });
    $("#exportReject").click(function () {
        $("#Rejreq").jqxGrid('exportdata', 'xlsx', 'Gate pass Rejected');
    });


    $('#Gatepassreq').on('rowclick', function (event) {
        const rowIndex = event.args.rowindex;
        const sel = $('#Gatepassreq').jqxGrid('getselectedrowindexes');
        const isSel = sel.indexOf(rowIndex) !== -1;
        if (isSel) {
            $('#Gatepassreq').jqxGrid('unselectrow', rowIndex);
        } else {
            $('#Gatepassreq').jqxGrid('selectrow', rowIndex);
        }
    });


    $("#approve").on('click', function () {

        const selectedRowIndexes = $("#Gatepassreq").jqxGrid("getselectedrowindexes");

        if (selectedRowIndexes.length === 0) {
            toastr.error("No rows selected for approval");
            return;
        }

        const selectedDocNumbers = selectedRowIndexes
            .map(i => {
                const rowData = $("#Gatepassreq").jqxGrid("getrowdata", i);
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
            url: "/Common/ApproveGatepassL2",
            data: { documentNumbers: docNumbersString }, // matches controller parameter
            success: function (response) {

                const result = response[0];
                const status = result.success || result.Success;

                switch (status) {
                    case 'approved':
                        toastr.success("Selected rows approved successfully.");

                        $("#Gatepassreq").jqxGrid('clearselection');
                        $("#Gatepassreq").jqxGrid('updatebounddata');

                        setTimeout(() => {
                            window.location = "/Approval/GatepassApproval2";
                        }, 1500);
                        break;

                    case 'already_approved':
                        toastr.warning("Selected rows are already approved.");
                        break;

                    case 'rejected':
                        toastr.error("Some selected rows were rejected. Approval not allowed.");
                        break;

                    case 'no_rows_updated':
                        toastr.warning("Selected rows were already approved or do not exist.");
                        break;

                    default:
                        toastr.error("Unexpected error occurred.");
                }

            },
            error: function (xhr, status, error) {
                console.error("Approval error:", error);
                toastr.error("An error occurred during approval.");
            }
        });

    });








    $("#reject").on('click', function () {
        const selectedRowIndexes = $("#Gatepassreq").jqxGrid("getselectedrowindexes");

        if (selectedRowIndexes.length === 0) {
            toastr.error("No rows selected for rejection");
            return;
        }

        // Build comma-separated string WITHOUT quotes for SQL IN
        const selectedDocNumbers = selectedRowIndexes
            .map(rowIndex => $("#Gatepassreq").jqxGrid("getrowdata", rowIndex).documentNumber)
            .filter(doc => doc) // remove null/undefined
            .join(","); // just comma-separated

        if (!selectedDocNumbers) {
            toastr.error("No valid Document Numbers found for rejection.");
            return;
        }

        // Send as form data to controller
        $.ajax({
            type: "POST",
            url: "/Common/RejectGatepassL2",
            data: { documentNumbers: selectedDocNumbers },
            success: function (response) {
                const result = response[0];
                if (result.success === 'rejected') {
                    toastr.success("Selected rows rejected successfully.", "Success");
                    setTimeout(() => window.location = "/Approval/GatepassApproval2", 2000);
                } else if (result.success === 'already_approved') {
                    toastr.warning("Selected rows are already approved. Rejection not allowed.");
                } else if (result.success === 'already_rejected') {
                    toastr.warning("Selected rows are already rejected.");
                } else {
                    toastr.error("An error occurred during rejection.");
                }
            },
            error: function (xhr, status, error) {
                console.error("Rejection error:", error);
                toastr.error("An error occurred during rejection.");
            }
        });
    });






    $('#approve, #reject, #export').css('display', 'inline-block');



    $('#Gatepassreq').on('bindingcomplete', function () {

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
            $('#Gatepassreq').show();
            popmat(docnum);
            $('#Gatepassreq').jqxGrid('autoresizecolumns');
        } else {
            $('#Gatepassreq').hide();
        }
    });



    $("#export").click(function () {
        $("#Gatepassreq").jqxGrid('exportdata', 'xlsx', 'PR Waiting for Approval');
    });




    $('#Gatepassreq').jqxGrid('setcolumnproperty', -1, 'pinned', true);


    function popmat(docnum) {
      
        const source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'lift', type: 'string' },
                { name: 'name', type: 'string' },
                { name: 'employeeNumber', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'purpose', type: 'string' },
                { name: 'reason', type: 'string' },
                { name: 'createdOn', type: 'date' },
                { name: 'l1status', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'tleave', type: 'string' },
                { name: 'documentNumber', type: 'string' },
                { name: 'outTime', type: 'time' },
                { name: 'inTime', type: 'time' }

            ],
            async: false,
            url: '/production/GetGatepass2',
            contentType: 'application/json; charset=utf-8',
            type: 'GET',
            data: {
                docnum: JSON.stringify(docnum),
                style: "full",
                maxrows: 50,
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
        console.log(dataAdapter._source);
        console.log(dataAdapter.records);



        $('#Gatepassreq').jqxGrid({
            width: '100%',
            theme: ttheme,
            height: 400,
            source: dataAdapter,
            pageable: true,
            pagesize: 100,
            pagesizeoptions: ['100', '200', '500'],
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
                { datafield: 'lift', text: 'Shift', width: 150, cellsalign: 'left' },
                { datafield: 'name', text: 'Name', width: 250, cellsalign: 'left' },
                { datafield: 'employeeNumber', text: 'Employee Number', width: 150, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 150, cellsalign: 'left' },
                { datafield: 'purpose', text: 'Purpose', width: 150, cellsalign: 'left' },
                { datafield: 'tleave', text: 'LeaveType', width: 120, cellsalign: 'left' },
                { datafield: 'reason', text: 'Reason', width: 150, cellsalign: 'left' },
                { datafield: 'inTime', text: 'In Time', width: 120, cellsalign: 'left' },
                { datafield: 'outTime', text: 'Out Time', width: 120, cellsalign: 'left' },
                { datafield: 'createdOn', text: 'Created On', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, cellsalign: 'left'},
                {
                    datafield: 'l1status',
                    text: 'L1 Approval Status',
                    width: 150,
                    cellsalign: 'left',
                    cellsrenderer: function (row, columnfield, value) {
                        let bgColor = '', textColor = '';
                        if (value === 'Y') { bgColor = '#d4edda'; textColor = '#155724'; }
                        else if (value === 'R') { bgColor = '#f8d7da'; textColor = '#721c24'; }
                        else if (value === 'NAP') { bgColor = '#fff3cd'; textColor = '#856404'; }
                        return `<div style="background-color: ${bgColor}; color: ${textColor}; height: 100%; padding: 10px;">${value}</div>`;
                    }
                },
                {
                    datafield: 'l2status',
                    text: 'L2 Approval Status',
                    width: 150,
                    cellsalign: 'left',
                    cellsrenderer: function (row, columnfield, value) {
                        let bgColor = '', textColor = '';
                        if (value === 'Y') { bgColor = '#d4edda'; textColor = '#155724'; }
                        else if (value === 'R') { bgColor = '#f8d7da'; textColor = '#721c24'; }
                        else if (value === 'NAP') { bgColor = '#fff3cd'; textColor = '#856404'; }
                        return `<div style="background-color: ${bgColor}; color: ${textColor}; height: 100%; padding: 10px;">${value}</div>`;
                    }
                }
            ]
        });
    }





    function Approvereq() {
        var empId = document.getElementById('username').innerText.trim();
        console.log("empId from page:", empId);

        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'lift', type: 'string' },
                { name: 'name', type: 'string' },
                { name: 'employeeNumber', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'purpose', type: 'string' },
                { name: 'reason', type: 'string' },
                { name: 'createdOn', type: 'date' },
                { name: 'l1status', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'documentNumber', type: 'string' },
                { name: 'outTime', type: 'time' },
                { name: 'inTime', type: 'time' }


            ],
            async: false,
            data: { empId: empId }, 
            url: '/production/GetApprovegatepass2',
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
                { datafield: 'lift', text: 'shift', width: 150, cellsalign: 'left' },
                { datafield: 'name', text: 'Name', width: 250, cellsalign: 'left' },
                { datafield: 'employeeNumber', text: 'Employee Number', width: 150, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 150, cellsalign: 'left' },
                { datafield: 'purpose', text: 'Purpose', width: 150, cellsalign: 'left' },
                { datafield: 'reason', text: 'Reason', width: 150, cellsalign: 'left' },
                { datafield: 'inTime', text: 'In Time', width: 120, cellsalign: 'left' },
                { datafield: 'outTime', text: 'Out Time', width: 120, cellsalign: 'left' },
                { datafield: 'createdOn', text: 'Created On', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, cellsalign: 'left', hidden: true },






            ]
        });
    }


    function Rejectedreq() {


        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'lift', type: 'string' },
                { name: 'name', type: 'string' },
                { name: 'employeeNumber', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'purpose', type: 'string' },
                { name: 'reason', type: 'string' },
                { name: 'createdOn', type: 'date' },
                { name: 'l1status', type: 'string' },
                { name: 'l2status', type: 'string' },
                { name: 'documentNumber', type: 'string' },
                { name: 'outTime', type: 'time' },
                { name: 'inTime', type: 'time' }


            ],
            async: false,
            url: '/production/Getl2gatepassreject',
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
                { datafield: 'lift', text: 'shift', width: 150, cellsalign: 'left' },
                { datafield: 'name', text: 'Name', width: 250, cellsalign: 'left' },
                { datafield: 'employeeNumber', text: 'Employee Number', width: 150, cellsalign: 'left' },
                { datafield: 'department', text: 'Department', width: 90, cellsalign: 'left' },
                { datafield: 'designation', text: 'Designation', width: 150, cellsalign: 'left' },
                { datafield: 'purpose', text: 'Purpose', width: 150, cellsalign: 'left' },
                { datafield: 'reason', text: 'Reason', width: 150, cellsalign: 'left' },
                { datafield: 'inTime', text: 'In Time', width: 120, cellsalign: 'left' },
                { datafield: 'outTime', text: 'Out Time', width: 120, cellsalign: 'left' },
                { datafield: 'createdOn', text: 'Created On', width: 150, cellsalign: 'left', cellsformat: 'dd-MM-yyyy HH:mm' },
                { datafield: 'documentNumber', text: 'Document Number', width: 150, cellsalign: 'left', hidden: true },


            ]
        });
    }

});


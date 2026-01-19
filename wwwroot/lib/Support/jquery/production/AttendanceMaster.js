$(document).ready(function () {
    ttheme = "darkblue";

    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#emp,#role,#con").jqxInput({ height: 30, width: '100%' });

    $("#export").click(function () {

        $("#attendance").jqxGrid('exportdata', 'xlsx', 'Attendance Master');
    });

    $("#fromdate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });
    $('#fromdate').on('close', function (event) {
        var date = event.args.date;
        var formattedDate = $.jqx.dataFormat.formatdate(date, 'yyyy-MM-dd');
    });

    //$("#save").on("click", function () {
    //    var dataVal = $("#fromdate").val();
    //    var totalVal = $("#emp").val();
    //    var onroleVal = $("#role").val();
    //    var contractVal = $("#con").val();
    //    var username = $("#username").text() || "Admin";

    //    if (!dataVal || !totalVal || !onroleVal || !contractVal) {
    //        toastr.error("Please fill all required fields.");
    //        return;
    //    }

    //    var execStmt =
    //        "INSERT INTO AttendanceMaster (Date, TotalEmployees, OnRole, Contract, Created, CreatedBy) " +
    //        "VALUES ('" + dataVal + "', '" + totalVal + "', '" + onroleVal + "', '" + contractVal + "', GETDATE(), '" + username + "');";

    //    console.log("Executing SQL:", execStmt);

    //    $.ajax({
    //        type: "POST",
    //        url: "/Common/GetExec",
    //        data: { Name: execStmt },
    //        success: function (response) {
    //            toastr.success("Record saved successfully!");
    //            setTimeout(function () {
    //                window.location = "/production/AttendanceMaster";
    //            }, 1000);
    //        },
    //        error: function (xhr) {
    //            toastr.error("Error while saving record!");
    //            console.error("Error:", xhr.responseText);
    //        }
    //    });
    //});

    popEmployeeGrid();
    function popEmployeeGrid() {
        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'date', type: 'string' },
                { name: 'totalEmployees', type: 'int' },
                { name: 'onRole', type: 'int' },
                { name: 'contract', type: 'int' },
                { name: 'created', type: 'date' },
                { name: 'createdBy', type: 'string' },
                { name: 'modified', type: 'date' },
                { name: 'modifiedBy', type: 'string' }
            ],
            async: false,
            url: '/Masters/GetEmployeeSummary'
        };

        var dataAdapter = new $.jqx.dataAdapter(source, {
            contentType: 'application/json; charset=utf-8'
        });

        var editRenderer = function (row, datafield, value) {
            var rowData = $("#attendance").jqxGrid('getrowdata', row);
            return '<img id="editIcon_' + rowData.id + '" class="editButton" data-row="' + row +
                '" style="cursor:pointer; margin-left:4px;" height="18" width="28" src="/lib/Support/images/edit.svg"/>';
        };

        $('#attendance').jqxGrid({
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
                { datafield: 'edit', text: 'Edit', width: 45, editable: false, cellsalign: 'left', columntype: 'button', cellsrenderer: editRenderer },

                { datafield: 'id', text: 'ID', width: 60, cellsalign: 'center' },
                { datafield: 'date', text: 'Date', width: 150, cellsalign: 'left' },
                { datafield: 'totalEmployees', text: 'Total Employees', width: 150, cellsalign: 'center' },
                { datafield: 'onRole', text: 'On Role', width: 120, cellsalign: 'center' },
                { datafield: 'contract', text: 'Contract', width: 120, cellsalign: 'center' },
                { datafield: 'created', text: 'Created', width: 160, cellsalign: 'center', cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                { datafield: 'createdBy', text: 'Created By', width: 150, cellsalign: 'left' },
                { datafield: 'modified', text: 'Modified', width: 160, cellsalign: 'center', cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                { datafield: 'modifiedBy', text: 'Modified By', width: 150, cellsalign: 'left' }
            ]
        });
    }
 
    $(document).off("click", ".editButton").on("click", ".editButton", function () {
        var rowIndex = $(this).data("row");
        var rowData = $("#attendance").jqxGrid("getrowdata", rowIndex);

        if (rowData) {
            $("#fromdate").jqxDateTimeInput('setDate', new Date(rowData.date));
            $("#emp").val(rowData.totalEmployees);
            $("#role").val(rowData.onRole);
            $("#con").val(rowData.contract);

            $("#attendance").attr("data-edit-id", rowData.id);

            toastr.info("Editing record ID: " + rowData.id);
        }
    });
    $("#save").on("click", function () {
        var dataVal = $("#fromdate").val();
        var totalVal = $("#emp").val();
        var onroleVal = $("#role").val();
        var contractVal = $("#con").val();
        var username = $("#username").text() || "Admin";
        var editId = $("#attendance").attr("data-edit-id");

        if (!dataVal || !totalVal || !onroleVal || !contractVal) {
            toastr.error("Please fill all required fields.");
            return;
        }

        var execStmt =
            `Attendance_InsertOrUpdate 
            @Id = ${editId ? editId : 'NULL'},
            @Date = '${dataVal}',
            @TotalEmployees = ${totalVal},
            @OnRole = ${onroleVal},
            @Contract = ${contractVal},
            @UserName = '${username}'`;

        $.ajax({
            type: "POST",
            url: "/Common/GatepassExec",
            data: { Name: execStmt },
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

                }

                if (editId)
                    toastr.success("Record updated successfully!");
                else
                    toastr.success("Record inserted successfully!");

                $("#attendance").removeAttr("data-edit-id");

                $('#attendance').jqxGrid('updatebounddata', 'cells');
                $("#fromdate").jqxDateTimeInput('setDate', null);
                $("#emp, #role, #con").val('');

                setTimeout(() => location.reload(), 1000);
            },
            error: function (xhr) {
                toastr.error("Error while saving record!");
                console.error("Error:", xhr.responseText);
            }
        });
    });

});
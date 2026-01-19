$(document).ready(function () {
    ttheme = "darkblue";

    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#emp,#role,#con,#tpresent,#tabs,#roleabs, #conabs").jqxInput({ height: 30, width: '100%' });

    $("#export").click(function () {

        $("#attendance").jqxGrid('exportdata', 'xlsx', 'Attendance Master');
    });

    $("#fromdate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });
    $('#fromdate').on('close', function (event) {
        var date = event.args.date;
        var formattedDate = $.jqx.dataFormat.formatdate(date, 'yyyy-MM-dd');
    });

    const shiftOptions = ["A Shift", "B Shift", "C Shift", "General"];

    $("#shift").jqxDropDownList({
        source: shiftOptions,
        selectedIndex: -1,
        placeHolder: "Select Shift",
        width: '100%',
        height: 30
    });



    function GetAttendanceGrid() {
        const source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'entryDate', type: 'date' },
                { name: 'totalEmployees', type: 'int' },
                { name: 'totalPresent', type: 'int' },
                { name: 'totalAbsent', type: 'int' },
                { name: 'totalOnRolePresent', type: 'int' },
                { name: 'totalContract', type: 'int' },
                { name: 'totalOnRoleAbsent', type: 'int' },
                { name: 'totalContractAbsent', type: 'int' },
                { name: 'shift', type: 'string' },
                { name: 'createdBy', type: 'string' },
                { name: 'createdDate', type: 'date' },
                { name: 'modified', type: 'date' },
                { name: 'modifiedBy', type: 'string' },
                { name: 'edit', type: 'string' } 

            ],
            async: false,
            url: '/Masters/GetATMaster'
        };

        const dataAdapter = new $.jqx.dataAdapter(source, {
            contentType: 'application/json; charset=utf-8'
        });

          const editrenderer = function (row, datafield, value) {
        const rowdata = $("#attendancegrid").jqxgrid('getrowdata', row);
        return '<img id="editicon_' + rowdata.id + '" class="editbutton" data-row="' + row +
            '" style="cursor:pointer; margin-left:4px;" height="18" width="28" src="/lib/support/images/edit.svg"/>';
    };

    $('#attendancegrid').jqxGrid({
        width: '100%',
        theme: ttheme,
        height: 200,
        source: dataAdapter,
        pageable: true,
        columnsResize: true,
        enabletooltips: true,
        sortable: true,
        filterable: true,
        showfilterrow: true,
        editable: false,
        columnsHeight: 30,
        selectionmode: 'singlecell',
        columns: [
            { datafield: 'edit', text: 'Edit', width: 45, cellsrenderer: editRenderer },
            { datafield: 'id', text: 'ID', width: 50, cellsalign: 'center' },
            { datafield: 'entryDate', text: 'Date', width: 120, cellsalign: 'center', cellsformat: 'yyyy-MM-dd' },
            { datafield: 'totalEmployees', text: 'Total Employees', width: 120, cellsalign: 'center' },
            { datafield: 'totalPresent', text: 'Total Present', width: 120, cellsalign: 'center' },
            { datafield: 'totalAbsent', text: 'Total Absent', width: 120, cellsalign: 'center' },
            { datafield: 'totalOnRolePresent', text: 'OnRole Present', width: 120, cellsalign: 'center' },
            { datafield: 'totalContract', text: 'Contract', width: 120, cellsalign: 'center' },
            { datafield: 'totalOnRoleAbsent', text: 'OnRole Absent', width: 120, cellsalign: 'center' },
            { datafield: 'totalContractAbsent', text: 'Contract Absent', width: 130, cellsalign: 'center' },
            { datafield: 'shift', text: 'Shift', width: 100, cellsalign: 'center' },
            { datafield: 'createdDate', text: 'Created', width: 150, cellsalign: 'center', cellsformat: 'yyyy-MM-dd HH:mm:ss' },
            { datafield: 'createdBy', text: 'Created By', width: 120, cellsalign: 'left' },
            { datafield: 'modified', text: 'Modified', width: 150, cellsalign: 'center', cellsformat: 'yyyy-MM-dd HH:mm:ss' },
            { datafield: 'modifiedBy', text: 'Modified By', width: 150, cellsalign: 'center' }  // removed cellsformat
        ]

    });

    



    GetAttendanceGrid();

    // Edit button functionality
    $(document).off("click", ".editButton").on("click", ".editButton", function () {
        const rowIndex = $(this).data("row");
        const rowData = $("#attendance").jqxGrid("getrowdata", rowIndex);

        if (rowData) {
            $("#fromdate").jqxDateTimeInput('setDate', new Date(rowData.entryDate));
            $("#emp").val(rowData.totalEmployees);
            $("#tpresent").val(rowData.totalPresent);
            $("#tabs").val(rowData.totalAbsent);
            $("#role").val(rowData.totalOnRolePresent);
            $("#con").val(rowData.totalContract);
            $("#roleabs").val(rowData.totalOnRoleAbsent);
            $("#conabs").val(rowData.totalContractAbsent);
            $("#shift").jqxDropDownList('selectItem', rowData.shift);

            $("#attendancegrid").attr("data-edit-id", rowData.id);

            toastr.info("Editing record ID: " + rowData.id);
        }
    });

    // Save button (insert or update)
    $("#save").on("click", function () {
        const dataVal = $("#fromdate").val();
        const empVal = $("#emp").val();
        const presVal = $("#tpresent").val();
        const absVal = $("#tabs").val();
        const onRolePres = $("#role").val();
        const conVal = $("#con").val();
        const onRoleAbs = $("#roleabs").val();
        const conAbs = $("#conabs").val();
        const shiftVal = $("#shift").val();
        const username = $("#username").text() || "Admin";
        const editId = $("#attendancegrid").attr("data-edit-id");

        if (!dataVal || !empVal || !presVal || !absVal) {
            toastr.error("Please fill all required fields.");
            return;
        }

        let execStmt = "";

        if (editId && editId !== "") {
            execStmt =
                "UPDATE ATMaster SET " +
                "EntryDate = '" + dataVal + "', " +
                "TotalEmployees = '" + empVal + "', " +
                "TotalPresent = '" + presVal + "', " +
                "TotalAbsent = '" + absVal + "', " +
                "TotalOnRolePresent = '" + onRolePres + "', " +
                "TotalContract = '" + conVal + "', " +
                "TotalOnRoleAbsent = '" + onRoleAbs + "', " +
                "TotalContractAbsent = '" + conAbs + "', " +
                "Shift = '" + shiftVal + "', " +
                "Modified = GETDATE(), " +
                "ModifiedBy = '" + username + "' " +
                "WHERE Id = " + editId + ";";
        } else {
            execStmt =
                "INSERT INTO ATMaster (EntryDate, TotalEmployees, TotalPresent, TotalAbsent, TotalOnRolePresent, TotalContract, TotalOnRoleAbsent, TotalContractAbsent, Shift, CreatedDate, CreatedBy) " +
                "VALUES ('" + dataVal + "', '" + empVal + "', '" + presVal + "', '" + absVal + "', '" + onRolePres + "', '" + conVal + "', '" + onRoleAbs + "', '" + conAbs + "', '" + shiftVal + "', GETDATE(), '" + username + "');";
        }

        console.log("Executing SQL:", execStmt) ;

        $.ajax({
            type: "POST",
            url: "/Common/GetExec",
            data: { Name: execStmt },
            success: function (response) {
                toastr.success(editId ? "Record updated successfully!" : "Record inserted successfully!");
                $("#attendance").removeAttr("data-edit-id");
                $('#attendance').jqxGrid('updatebounddata', 'cells');
                $("#fromdate").jqxDateTimeInput('setDate', null);
                $("#emp,#tpresent,#tabs,#role,#con,#roleabs,#conabs").val('');
                setTimeout(() => location.reload(), 1000);
            },
            error: function (xhr) {
                toastr.error("Error while saving record!");
                console.error("Error:", xhr.responseText);
            }
        });
    });

  });


$(document).ready(
    function () {
    ttheme = "darkblue";

    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });

    $("#export").click(function () {

        // Read selected criteria
        var date = $("#fromdate").val();                  // e.g. 2025-12-11
        var shift = $("#shift").jqxDropDownList("val");     // e.g. A Shift

        // Fallbacks (safety)
        date = date ? date.replace(/[/]/g, '-') : 'AllDates';
        shift = shift ? shift.replace(/\s+/g, '_') : 'AllShifts';

        // Build filename

        var fileName = `Attendance_${date}_${shift}`;
        $("#attendance").jqxGrid('exportdata', 'xlsx', fileName);
    });
    function showLoader() {
        $("#loader").show();
    }

    function hideLoader() {
        $("#loader").hide();
    }

    $("#fromdate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });
    $('#fromdate').on('close', function (event) {
        var date = event.args.date;
        var formattedDate = $.jqx.dataFormat.formatdate(date, 'yyyy-MM-dd');
    });

    $("#todate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });
    $('#todate').on('close', function (event) {
        var date = event.args.date;
        var formattedDate = $.jqx.dataFormat.formatdate(date, 'yyyy-MM-dd');
    });

        var roleOptions = ["All", "Contract", "On Role"];
        $("#role").jqxDropDownList({
            source: roleOptions,
            placeHolder: "Select",
            selectedIndex: 0,
            width: '100%',
            height: 30
        });

    var shiftOptions = ["A SHIFT", "B SHIFT", "C SHIFT", "General SHIFT", "FOD"];

 

    $("#shift").jqxDropDownList({
        source: shiftOptions,
        selectedIndex: 4,
        placeHolder: "Select",
        width: '100%',
        height: 30
    });




    function setDynamicPageSizeOptions(gridId) {
        const grid = $('#' + gridId);

        // Get total rows in grid
        const totalRows = grid.jqxGrid('getdatainformation').rowscount;
        if (totalRows === 0) return; // no data

        const halfRows = Math.ceil(totalRows / 2);

        // Default page size options
        let pageSizeOptions = ['10', '20'];

        if (halfRows > 20) pageSizeOptions.push(halfRows.toString());
        if (totalRows > halfRows) pageSizeOptions.push(totalRows.toString());

        // Update the grid
        grid.jqxGrid({ pagesizeoptions: pageSizeOptions });

        // Optionally, set pagesize to half rows or some default
        grid.jqxGrid({ pagesize: halfRows > 20 ? halfRows : 15 });
    }


    $("#fetch").off("click.fetch").on("click.fetch", function (e) {
        e.preventDefault();

        console.log("Fetch clicked");

        var fromDateObj = $('#fromdate').jqxDateTimeInput('getDate');
        var toDateObj = $('#todate').jqxDateTimeInput('getDate');

        if (!fromDateObj || !toDateObj) {
            alert('Please select both From and To dates');
            return;
        }
        var role = getDropDownText('#role');
        var shift = getDropDownText('#shift');

        if (!role) {
            toastr.error('Please select a Role');
            return;
        }

        if (!shift) {
            toastr.error('Please select a Shift');
            return;
        }
        var fromDate = $.jqx.dataFormat.formatdate(fromDateObj, 'yyyy-MM-dd');
        var toDate = $.jqx.dataFormat.formatdate(toDateObj, 'yyyy-MM-dd');

        // safe read of role/shift
        function getDropDownText(selector) {
            try {
                var sel = $(selector).jqxDropDownList('getSelectedItem');
                if (sel && sel.label) return sel.label;
                // fallback: try value()
                var v = $(selector).val();
                return v ? v.toString() : null;
            } catch (ex) {
                console.warn("Dropdown not initialized for", selector, ex);
                return null;
            }
        }
        var role = getDropDownText('#role');
        var shift = getDropDownText('#shift');

        console.log("Request params:", { FromDate: fromDate, ToDate: toDate, Role: role, Shift: shift });

        showLoader();

        $.ajax({
            type: "GET",
            url: "/Production/GetParallelData",    // match your controller
            dataType: "json",
            data: {
                FromDate: fromDate,
                ToDate: toDate,
                Role: role,
                Shift: shift
            }, // jQuery will add these as query string params
            timeout: 30000,
            success: function (response) {

                response.forEach(r => {
                    if (r.logDate) {
                        r.logDate = r.logDate.split('T')[0]; // remove time
                    }
                });

                hideLoader();
                console.log("Server response rows:", Array.isArray(response) ? response.length : response);

                // build/update jqxGrid (same as earlier)
                var source = {
                    localdata: response,
                    datatype: "array",
                    datafields: [
                        { name: 'employeeCode', type: 'string' },
                        { name: 'employeeName', type: 'string' },
                        { name: 'punchRecords', type: 'string' },
                        { name: 'logDate', type: 'string' },
                        { name: 'assignedShift', type: 'string' },// <-- use 'date' or 'string' depending on backend output
                    ]
                };

                var dataAdapter = new $.jqx.dataAdapter(source);

                if (!$("#attendance").data('initialized')) {
                    $("#attendance").jqxGrid({
                        width: '73%',
                        source: dataAdapter,
                        pageable: true,
                        sortable: true,
                        autoheight: false,
                        height: '500',
                        scrollmode:'deffered',
                        filterable: true,
                        altrows: true,
                        showfilterrow: true,
                        columnsresize: true,
                        pagesize: 15,
                        pagesizeoptions: ['5', '10', '15', '20', '50', '100', '200', '300'],

                   
                        columns: [
                            { text: 'Employee Code', dataField: 'employeeCode', width: 120 },
                            { text: 'Employee Name', dataField: 'employeeName', width: 170 },
                            { text: 'Punch Records', dataField: 'punchRecords', width: 370 },
                            { text: 'LogDate', dataField: 'logDate', width: 110 },
                            { text: 'Assigned Shift', dataField: 'assignedShift', width: 150 }
                        ]
                    });

                    $("#attendance").data('initialized', true);
                } else {
                    $("#attendance").jqxGrid({ source: dataAdapter });
                }
            },
            error: function (xhr, status, err) {
                hideLoader();
                console.error("AJAX error:", status, err, "xhr.status:", xhr.status);
                console.error("ResponseText:", xhr.responseText);
                alert('Error fetching data. See console (F12) for details.');
            }


        });

        $('#attendance').on('bindingcomplete', function () {
            const grid = $(this);
            const totalRows = grid.jqxGrid('getdatainformation').rowscount;
            console.log("Total Rows in Grid:", totalRows);

            setDynamicPageSizeOptions('attendance'); // your function that sets half & total rows
        });
    });

    // Auto load data on page load





    setTimeout(function () {
        $("#fetch").trigger("click");
    }, 300);
});
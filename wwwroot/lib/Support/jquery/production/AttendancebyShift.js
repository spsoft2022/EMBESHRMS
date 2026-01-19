$(document).ready(function () {
    const ttheme = "darkblue";

    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#export").click(function () {
        $("#attendance").jqxGrid('exportdata', 'xlsx', 'Attendance');
    });

    function showLoader() { $("#loader").show(); }
    function hideLoader() { $("#loader").hide(); }

    $("#fromdate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });

    const shiftOptions = ["A Shift", "B Shift", "C Shift", "General", "FOD"];
    $("#shift").jqxDropDownList({
        source: shiftOptions,
        selectedIndex: -1,
        placeHolder: "Select Shift",
        width: '100%',
        height: 30
    });

    function getDropDownText(selector) {
        try {
            var sel = $(selector).jqxDropDownList('getSelectedItem');
            if (sel && sel.label) return sel.label;
            var v = $(selector).val();
            return v ? v.toString() : null;
        } catch (ex) {
            console.warn("Dropdown not initialized for", selector, ex);
            return null;
        }
    }

    $("#fetch").off("click.fetch").on("click.fetch", function (e) {
        e.preventDefault();

        var fromDateObj = $('#fromdate').jqxDateTimeInput('getDate');
        if (!fromDateObj) {
            toastr.error('Please select a Date');
            return;
        }

        var shift = getDropDownText('#shift');
        if (!shift) {
            toastr.error('Please select a Shift');
            return;
        }

        var fromDate = $.jqx.dataFormat.formatdate(fromDateObj, 'yyyy-MM-dd');
        console.log("Request params:", { FromDate: fromDate, Shift: shift });

        showLoader();

        $.ajax({
            type: "GET",
            url: "/Production/GetShiftData",
            dataType: "json",
            data: {
                FromDate: fromDate,
                Shift: shift
            },
            timeout: 30000,
            success: function (response) {
                hideLoader();
                console.log("Server response rows:", Array.isArray(response) ? response.length : response);

                var source = {
                    localdata: response,
                    datatype: "array",
                    datafields: [
                        { name: 'employeeCode', type: 'string' },
                        { name: 'inTime', type: 'date' },
                        { name: 'outTime', type: 'date' },
                        { name: 'extraHours', type: 'string' }
                    ]
                };

                var dataAdapter = new $.jqx.dataAdapter(source);

                if (!$("#attendance").data('initialized')) {
                    $("#attendance").jqxGrid({
                        width: '70%',
                        source: dataAdapter,
                        pageable: true,
                        sortable: true,
                        autoheight: true,
                        altrows: true,
                        columnsresize: true,
                        columns: [
                            { text: 'Employee Code', dataField: 'employeeCode', width: 150 },
                            { text: 'In Time', dataField: 'inTime', width: 200, cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                            { text: 'Out Time', dataField: 'outTime', width: 200, cellsformat: 'yyyy-MM-dd HH:mm:ss' },
                            { text: 'Extra Hours', dataField: 'extraHours', width: 150 }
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
                toastr.error('Error fetching data. Check console for details.');
            }
        });
    });
});

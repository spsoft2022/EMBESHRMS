$(document).ready(function () {
    const ttheme = "darkblue";

    $("#export").jqxButton({ width: 220, height: 25, theme: ttheme });
    $("#export").click(function () {
        $("#absentgrid").jqxGrid('exportdata', 'xlsx', 'Absent List');
    });

    function showLoader() { $("#loader").show(); }
    function hideLoader() { $("#loader").hide(); }

    $("#fromdate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme, formatString: 'dd-MM-yyyy' });

 

    $("#fetch").off("click.fetch").on("click.fetch", function (e) {
        e.preventDefault();

        var fromDateObj = $('#fromdate').jqxDateTimeInput('getDate');
        if (!fromDateObj) {
            toastr.error('Please select a Date');
            return;
        }

        var fromDate = $.jqx.dataFormat.formatdate(fromDateObj, 'yyyy-MM-dd');
        console.log("Request params:", { FromDate: fromDate });

        showLoader();

        $.ajax({
            type: "GET",
            url: "/Production/GetAbsentData",
            dataType: "json",
            data: {
                FromDate: fromDate,
            },
            timeout: 30000,
            success: function (response) {
                hideLoader();
                console.log("Server response rows:", Array.isArray(response) ? response.length : response);

                var source = {
                    localdata: response,
                    datatype: "array",
                    datafields: [
                        { name: 'empID', type: 'string' },
                        { name: 'nameOfEmployee', type: 'string' },
                        { name: 'department', type: 'string' },
                        { name: 'section', type: 'string' },
                        { name: 'designation', type: 'string' }
                    ]
                };

                var dataAdapter = new $.jqx.dataAdapter(source);

                if (!$("#absentgrid").data('initialized')) {
                    $("#absentgrid").jqxGrid({
                        width: '100%',
                        source: dataAdapter,
                        pageable: true,
                        filterable: true,
                        showfilterrow: true,
                        sortable: true,
                        autoheight: true,
                        altrows: true,
                        columnsresize: true,
                        columns: [
                            { text: 'Employee Code', dataField: 'empID', width: 150 },
                            { text: 'Employee Name', dataField: 'nameOfEmployee', width: 250 },
                            { text: 'Designation', dataField: 'designation', width: 200 },
                            { text: 'Department', dataField: 'department', width: 200 },
                            { text: 'Section', dataField: 'section', width: 200 },
                        ]
                    });
                    $("#absentgrid").data('initialized', true);
                } else {
                    $("#absentgrid").jqxGrid({ source: dataAdapter });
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

// DashboardSummary.js (expects camelCase JSON keys)
(function () {
    var ttheme = "darkblue";

    function formatDate(d) {
        var yyyy = d.getFullYear();
        var mm = ('0' + (d.getMonth() + 1)).slice(-2);
        var dd = ('0' + d.getDate()).slice(-2);
        return yyyy + '-' + mm + '-' + dd;
    }

    $(function () {
        $("#fromDate").jqxDateTimeInput({
            width: '160px', height: '32px', selectionMode: 'single',
            formatString: 'dd-MM-yyyy', showTimeButton: false, theme: ttheme
        });
        $("#toDate").jqxDateTimeInput({
            width: '160px', height: '32px', selectionMode: 'single',
            formatString: 'dd-MM-yyyy', showTimeButton: false, theme: ttheme
        });

        var today = new Date();
        var prior = new Date(); prior.setDate(today.getDate() - 6);
        $("#fromDate").jqxDateTimeInput('setDate', prior);
        $("#toDate").jqxDateTimeInput('setDate', today);

        // columns use camelCase dataField names to match server JSON
        var columns = [
            { text: 'SummaryDate', dataField: 'summaryDate', width: 110, cellsAlign: 'center', align: 'center' },
            { text: 'TotalEmployees', dataField: 'totalEmployees', width: 120, cellsAlign: 'right', align: 'center' },
            { text: 'Shift A', dataField: 'shiftA_Count', width:130, cellsAlign: 'right', align: 'center' },
            { text: 'Shift B', dataField: 'shiftB_Count', width: 130, cellsAlign: 'right', align: 'center' },
            { text: 'Shift C', dataField: 'shiftC_Count', width: 130, cellsAlign: 'right', align: 'center' },
            { text: 'General', dataField: 'general_Count', width: 130, cellsAlign: 'right', align: 'center' },
            { text: 'Late Punch', dataField: 'late_Count', width: 130, cellsAlign: 'right', align: 'center', hidden: true },
            { text: 'Mis Punch', dataField: 'outOfWindow_Count', width: 130, cellsAlign: 'right', align: 'center', hidden: true },
            { text: 'Total Present', dataField: 'fod', width: 130, cellsAlign: 'right', align: 'center' },

            // ✔ Present Percentage Column
            {
                text: 'Present (%)', dataField: 'presentPercent', width: 110, cellsAlign: 'right', align: 'center',
                cellsFormat: 'd2',
                cellsRenderer: function (row, column, value) {
                    let n = parseFloat(value) || 0;
                    return `<div style="margin:4px;text-align:right;">${n.toFixed(2)}</div>`;
                }
            },

            { text: 'Total Absents', dataField: 'absents', width: 120, cellsAlign: 'right', align: 'center' },

            // ✔ Absent Percentage Column
            {
                text: 'Absent (%)', dataField: 'absentPercent', width: 125, cellsAlign: 'right', align: 'center',
                cellsFormat: 'd2',
                cellsRenderer: function (row, column, value) {
                    let n = parseFloat(value) || 0;
                    return `<div style="margin:4px;text-align:right;">${n.toFixed(2)}</div>`;
                }
            }
        ];


        // datafields also match camelCase
        var source = {
            localdata: [],
            datatype: "array",
            datafields: [
                { name: 'summaryDate', type: 'string' },
                { name: 'totalEmployees', type: 'number' },
                { name: 'fod', type: 'number' },
                { name: 'absents', type: 'number' },
                { name: 'shiftA_Count', type: 'number' },
                { name: 'shiftB_Count', type: 'number' },
                { name: 'shiftC_Count', type: 'number' },
                { name: 'general_Count', type: 'number' },
                { name: 'late_Count', type: 'number' },
                { name: 'outOfWindow_Count', type: 'number' },

                // Add missing field
                { name: 'presentPercent', type: 'number' },
                { name: 'absentPercent', type: 'number' }
            ]
        };
        var dataAdapter = new $.jqx.dataAdapter(source);


        $("#summaryGrid").jqxGrid({
            width: '100%',
            source: dataAdapter,
            columnsresize: true,
            pageable: true,
            autoheight: true,
            columns: columns,
            pagesize: 10,
            pagesizeoptions: ['10', '25', '50', '100'],
            altrows: true,
            sortable: true,
            filterable: true,
            showtoolbar: true,
            rendertoolbar: function (toolbar) {
                var container = $("<div style='margin: 5px;'></div>");
                toolbar.append(container);
            }
        });

        function loadSummary() {
            var fromDt = $("#fromDate").jqxDateTimeInput('getDate');
            var toDt = $("#toDate").jqxDateTimeInput('getDate');
            if (!fromDt || !toDt) {
                toastr.error('Please select both From and To dates.');
                return;
            }

            var from = formatDate(fromDt);
            var to = formatDate(toDt);

            $("#btnGet").prop('disabled', true).text('Loading...');

            $.ajax({
                url: '/Dashboard/GetSummary',
                type: 'GET',
                data: { fromDate: from, toDate: to },
                dataType: 'json',
                cache: false,
                timeout: 60000
            })
                .done(function (resp) {
                    if (!Array.isArray(resp)) {
                        toastr.error('Unexpected response from server.');
                        return;
                    }

                    // convert server's ISO date string to yyyy-MM-dd string for display
                    resp.forEach(function (r) {
                        if (r && r.summaryDate) {
                            // robustly handle "2025-12-01T00:00:00" or Date object
                            try {
                                var s = (typeof r.summaryDate === 'string') ? r.summaryDate : r.summaryDate.toString();
                                r.summaryDate = s.substr(0, 10);
                            } catch (e) {
                                r.summaryDate = r.summaryDate;
                            }
                        }
                    });

                    var newSource = {
                        localdata: resp,
                        datatype: "array",
                        datafields: source.datafields
                    };
                    var newAdapter = new $.jqx.dataAdapter(newSource);
                    $("#summaryGrid").jqxGrid({ source: newAdapter });

                    if (!resp.length) {
                        toastr.info('No records found for selected range.');
                    }
                })
                .fail(function (xhr, status, error) {
                    var msg = (xhr && xhr.responseText) ? xhr.responseText : error;
                    toastr.error('Failed to load summary: ' + msg);
                })
                .always(function () {
                    $("#btnGet").prop('disabled', false).text('Get Summary');
                });
        }

        $("#btnGet").on('click', function () {
            loadSummary();
        });

        $("#btnExport").on('click', function () {
            $("#summaryGrid").jqxGrid('exportdata', 'xlsx', 'DashboardSummary');
        });

        // initial load
        loadSummary();
    });
})();

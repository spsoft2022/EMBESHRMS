$(document).ready(function () {
    const ttheme = "darkblue";
    window.lastShift = null; // used by export button

    // -------------------------
    // UI init
    // -------------------------
    // Initialize date input
    $("#fromdate").jqxDateTimeInput({
        width: 180,
        height: 30,
        theme: ttheme
    });

    const shiftOptions = [
        { id: 12, text: "A Shift" },
        { id: 15, text: "B Shift" },
        { id: 14, text: "C Shift" },
        { id: 5, text: "General" },
        { id: 0, text: "FOD" }   // if FOD is special
    ];


    $("#shift").jqxDropDownList({
        source: shiftOptions,
        displayMember: "text",   // what user sees
        valueMember: "id",       // what you send to backend
        selectedIndex: 4,
        placeHolder: "Select Shift",
        width: "100%",
        height: 30
    });

    // -------------------------
    // Helpers: ensure container + convert to jqx adapter
    // -------------------------
    function ensureGridContainer() {
        if ($("#employeeGrid").length === 0) {
            const $target = $("#employeeListModal .modal-body").length ? $("#employeeListModal .modal-body") : $("body");
            $target.append('<div id="employeeGrid" style="width:100%;"></div>');
            console.info("ensureGridContainer: created #employeeGrid dynamically");
        }
    }

    // helper: convert a plain source to jqx dataAdapter if needed
    function toDataAdapter(maybeAdapter) {
        try {
            if (maybeAdapter && typeof maybeAdapter.dataBind === "function") {
                return maybeAdapter;
            }
        } catch (e) { /* ignore */ }

        if (maybeAdapter && typeof maybeAdapter === "object" && maybeAdapter.localdata !== undefined) {
            try {
                return new $.jqx.dataAdapter(maybeAdapter);
            } catch (e) {
                console.warn("Failed to create jqx dataAdapter from source:", e, maybeAdapter);
                return null;
            }
        }

        return null;
    }

    // -------------------------
    // grid columns (unchanged)
    // -------------------------
    const employeeGridColumns = [
        { text: "Employee Code", datafield: "employeeCode", width: 120 },
        { text: "Employee Name", datafield: "employeeName", width: 200 },
        { text: "Shift", datafield: "assignedShift", width: 100 },
        {
            text: "In Time",
            datafield: "inTime",
            width: 100,
            cellsformat: "dd-MMM-yyyy HH:mm"
        },
        {
            text: "Out Time",
            datafield: "outTime",
            width: 100,
            cellsformat: "dd-MMM-yyyy HH:mm"
        }
    ];

    // -------------------------
    // createEmployeeGrid (defensive, two-step init)
    // -------------------------
    function createEmployeeGrid(sourceAdapterOrSource) {
        ensureGridContainer();
        const $grid = $("#employeeGrid");

        if ($grid.length === 0) {
            console.error("createEmployeeGrid: #employeeGrid still missing.");
            toastr.error("Internal: Employee grid container missing.");
            return;
        }
        if (typeof $.fn.jqxGrid !== "function") {
            console.error("jqxGrid plugin not loaded.");
            toastr.error("Internal: jqxWidgets not loaded.");
            return;
        }

        // convert source if possible, but DO NOT dataBind() now
        let adapter = toDataAdapter(sourceAdapterOrSource);
        if (!adapter && sourceAdapterOrSource && sourceAdapterOrSource.localdata !== undefined) {
            try { adapter = new $.jqx.dataAdapter(sourceAdapterOrSource); } catch (e) { adapter = null; }
        }

        // fallback empty adapter (matching expected datafields)
        const emptyAdapter = new $.jqx.dataAdapter({
            localdata: [], datatype: "array", datafields: [
                { name: "employeeCode", type: "string" },
                { name: "employeeName", type: "string" },
                { name: "assignedShift", type: "string" },
                { name: "inTime", type: "string" },
                { name: "outTime", type: "string" }
            ]
        });

        // destroy any existing grid but keep container
        try {
            if ($grid.data("jqxGrid")) {
                $grid.jqxGrid("destroy");
                $grid.empty();
            }
        } catch (e) {
            console.warn("destroy failed", e);
            $grid.off().empty();
        }

        // 1) create grid quickly with empty source and showfilterrow=false
        try {
            $grid.jqxGrid({
                width: "100%",
                autoheight: false,
                theme: ttheme,
                source: emptyAdapter,
                pageable: true,
                pagesize: 20,
                sortable: true,
                filterable: true,
                showfilterrow: false,     // important: start with false to avoid race
                columnsresize: true,
                virtualmode: false,
                selectionmode: "singlerow",
                columns: employeeGridColumns
            });
        } catch (err) {
            console.error("createEmployeeGrid: initial jqxGrid init failed:", err);
            toastr.error("Failed to initialize employee grid. Check console.");
            return;
        }

        // 2) set the real adapter into the already-initialized grid inside a begin/end update block
        if (adapter) {
            try {
                $grid.jqxGrid("beginupdate");
                $grid.jqxGrid({ source: adapter });
                $grid.jqxGrid("endupdate");
            } catch (err) {
                console.warn("createEmployeeGrid: set source failed, will set source directly on grid element:", err);
                try {
                    $grid.jqxGrid({ source: adapter });
                } catch (e) {
                    console.error("createEmployeeGrid: set source direct failed:", e);
                }
            }
        }

        // 3) enable filter row after a short delay (lets internal DOM settle)
        setTimeout(function () {
            try {
                $grid.jqxGrid({ showfilterrow: true });
            } catch (e) {
                console.warn("Failed to enable showfilterrow after init; retrying once:", e);
                setTimeout(function () {
                    try { $grid.jqxGrid({ showfilterrow: true }); } catch (ee) { console.error("Final showfilterrow enable failed", ee); }
                }, 200);
            }
        }, 120); // 120ms usually enough; bump to 200-300ms if needed
    }

    // -------------------------
    // Initialize export button ONCE
    // -------------------------
    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#export").off("click").on("click", function () {
        const now = new Date();
        const formatted = now
            .toISOString()
            .replace(/T/, "_")
            .replace(/:/g, "-")
            .replace(/\..+/, ""); // Removes milliseconds

        const shiftName = window.lastShift || "shift";
        // ensure grid exists before export
        if ($("#employeeGrid").length && $("#employeeGrid").data("jqxGrid")) {
            $("#employeeGrid").jqxGrid(
                "exportdata",
                "xlsx",
                `Employees_${shiftName}_${formatted}`
            );
        } else {
            toastr.info("No employee data available to export.");
        }
    });

    // -------------------------
    // Dashboard loader
    // -------------------------
    function loadAttendanceDashboard() {
        var date = $("#fromdate").val();                // date as string
        var shift = $("#shift").jqxDropDownList("val"); // selected shift
        var shiftItem = $("#shift").jqxDropDownList("getSelectedItem");
        var shiftText = shiftItem ? shiftItem.label : "";

        if (!date || shift === null || shift === undefined) {
            toastr.warning("Please select date and shift.");
            return;
        }

        // Show loader
        $("#loader").show();

        $.getJSON(
            `/production/GetAttendanceDashboard?inputDate=${encodeURIComponent(date)}&shift=${encodeURIComponent(shift)}`
        )
            .done(function (data) {
                $("#dashboardChartContainer").hide();

                if (!data || data.length === 0) {
                    toastr.warning("No data available for selected shift/date.");
                    return;
                }

                $("#dashboardChartContainer").show();

                const labels = data.map((x) => x.shiftName);
                const empCounts = data.map((x) => x.totalEmployees);

                const totalPresent = data
                    .filter(x => x.shiftName !== "Absent")
                    .reduce((sum, x) => sum + x.totalEmployees, 0);

                // Derive totals from data
                const totalEmployees = empCounts.reduce((a, b) => a + b, 0);

                const shiftColorMap = {
                    "A Shift": "#3399ff",
                    "B Shift": "#00b300",
                    "C Shift": "#ff9900",
                    General: "#cc33ff",
                    FOD: "#999999"
                };

                const ctx = document.getElementById("attendance").getContext("2d");

                // Destroy previous chart instance if exists
                if (window.attendanceChartInstance) {
                    window.attendanceChartInstance.destroy();
                }

                window.attendanceChartInstance = new Chart(ctx, {
                    type: "bar",
                    data: {
                        labels: labels,
                        datasets: [
                            {
                                data: empCounts,
                                backgroundColor: labels.map((l) => shiftColorMap[l] || "#666666")
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            datalabels: {
                                anchor: "center",
                                align: "center",
                                color: "white",
                                formatter: (value) => value,
                                font: { weight: "bold", size: 14 }
                            },
                            legend: { display: false },
                            title: {
                                display: true,
                                text: `Attendance Dashboard - ${shiftText} (${date})
Total Employees: ${totalEmployees} | Sum of All Shifts: ${totalPresent}`,
                                font: { size: 16, weight: "bold" },
                                color: "#333"
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                ticks: { stepSize: 20 }
                            }
                        },
                        onHover: function (event, chartElement) {
                            event.native.target.style.cursor = chartElement.length ? "pointer" : "default";
                        }
                    },
                    plugins: [ChartDataLabels]
                });

                // Attach click handler to canvas AFTER chart is created
                $("#attendance").off("click").on("click", function (evt) {
                    const chart = window.attendanceChartInstance;
                    const points = chart.getElementsAtEventForMode(evt, "nearest", { intersect: true }, true);

                    if (!points.length) return;

                    const firstPoint = points[0];
                    const clickedShift = chart.data.labels[firstPoint.index];

                    // If overall selection is FOD, we want employees of the clicked shift
                    const shiftForApi = shift === "FOD" ? clickedShift : shift;

                    loadEmployeeList(date, clickedShift);
                });
            })
            .fail(function () {
                toastr.error("Failed to load dashboard");
                $("#dashboardChartContainer").hide();
            })
            .always(function () {
                // Hide loader after request completes
                $("#loader").hide();
            });
    }

    // wire dashboard triggers
    $("#fromdate").on("valueChanged", loadAttendanceDashboard);
    $("#shift").on("change", loadAttendanceDashboard);

    // -------------------------
    // Employee list loader (patched to initialize grid after modal shown)
    // -------------------------
    function loadEmployeeList(date, shiftForApi) {
        // save last shift for export name
        window.lastShift = shiftForApi;

        // Show loader
        $("#loader").show();

        $.getJSON(
            `/production/GetEmployeesByShift?inputDate=${encodeURIComponent(date)}&shift=${encodeURIComponent(shiftForApi)}`
        )
            .done(function (empData) {
                // normalize empData to an array (always non-null)
                const safeData = Array.isArray(empData) ? empData : (empData ? [empData] : []);

                // if no rows, show message but still bind an empty array (prevents prerender crash)
                if (!safeData.length) {
                    toastr.info(`No employees found for ${shiftForApi} on ${date}.`);
                }

                // data source for grid
                const source = {
                    localdata: safeData,
                    datatype: "array",
                    datafields: [
                        { name: "employeeCode", type: "string" },
                        { name: "employeeName", type: "string" },
                        { name: "assignedShift", type: "string" },
                        { name: "inTime", type: "string" },   // change to "date" if you parse these to Date
                        { name: "outTime", type: "string" }
                    ]
                };

                const dataAdapter = new $.jqx.dataAdapter(source);

                // sanity check: make sure your column definitions reference valid datafields
                if (Array.isArray(employeeGridColumns)) {
                    const dfNames = source.datafields.map(df => df.name);
                    const badCols = employeeGridColumns.filter(c => c.datafield && dfNames.indexOf(c.datafield) === -1);
                    if (badCols.length) {
                        console.warn("jqxGrid columns reference missing datafields:", badCols.map(c => c.datafield));
                    }
                }

                // bind adapter first (helps some jqx versions)
                try { dataAdapter.dataBind(); } catch (e) { console.warn("dataBind failed", e); }

                // update modal title and show modal first
                $("#employeeListTitle").text(`Employees - ${shiftForApi} (${date}) [${safeData.length}]`);
                $("#employeeListModal").modal("show");

                // ensure container exists in modal
                ensureGridContainer();

                // initialize or update grid only after modal is visible
                $("#employeeListModal").one("shown.bs.modal", function () {
                    const $grid = $("#employeeGrid");

                    try {
                        if ($grid.data("jqxGrid")) {
                            // safe update: beginupdate -> set source -> endupdate
                            $grid.jqxGrid("beginupdate");
                            $grid.jqxGrid({ source: dataAdapter });
                            $grid.jqxGrid("endupdate");

                            // ensure filter row is enabled after update (safe delayed attempt)
                            setTimeout(function () {
                                try { $grid.jqxGrid({ showfilterrow: true }); } catch (e) { /* ignore */ }
                            }, 120);
                        } else {
                            // first-time create
                            createEmployeeGrid(dataAdapter);
                        }
                    } catch (outerErr) {
                        console.error("Grid update/create failed -> recreating. Err:", outerErr);
                        createEmployeeGrid(dataAdapter);
                    }
                });
            })
            .fail(function () {
                toastr.error("Failed to load employee list.");
            })
            .always(function () {
                // Hide loader
                $("#loader").hide();
            });
    }

    // Optionally call initial load if desired
    // loadAttendanceDashboard();
});

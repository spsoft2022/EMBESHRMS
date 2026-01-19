$(document).ready(function () {

    var ttheme = "";

    // ✅ Initialize buttons
    $("#export").jqxButton({ theme: ttheme, height: 25, width: 120 });
    $("#save").jqxButton({ theme: ttheme, height: 25, width: 120 });

    // ✅ Export button
    $("#export").click(function () {
        $("#empdet").jqxGrid('exportdata', 'xlsx', 'Employee Data');
    });

    // ✅ Load Employee Data Grid
    function popEmployeeData() {
        var source = {
            datatype: "json",
            datafields: [
                { name: 'id', type: 'number' },
                { name: 'empID', type: 'string' },
                { name: 'nameOfEmployee', type: 'string' },
                { name: 'designation', type: 'string' },
                { name: 'department', type: 'string' },
                { name: 'section', type: 'string' },
                { name: 'doj', type: 'date' },
                { name: 'qualification', type: 'string' },
                { name: 'cl', type: 'number' },
                { name: 'sl', type: 'number' },
                { name: 'el', type: 'number' },
                { name: 'coffList', type: 'number' },
                { name: 'created', type: 'date' },
                { name: 'createdBy', type: 'string' },
                { name: 'imageUrl', type: 'string' }
            ],
            url: '/production/Employeereport',
            async: false
        };

        var dataAdapter = new $.jqx.dataAdapter(source);

        $('#empdet').jqxGrid({
            width: '100%',
            theme: ttheme,
            height: 500,
            source: dataAdapter,
            pageable: true,
            sortable: true,
            filterable: true,
            showfilterrow: true,
            columnsResize: true,
            autoshowfiltericon: true,
            editable: true, // ✅ Make editable
            selectionmode: 'checkbox',
            columns: [
                { datafield: 'id', text: 'ID', width: 60, cellsalign: 'center' },
                { datafield: 'empID', text: 'Employee ID', width: 120 },
                { datafield: 'nameOfEmployee', text: 'Employee Name', width: 160 },
                { datafield: 'designation', text: 'Designation', width: 130 },
                { datafield: 'department', text: 'Department', width: 130 },
                { datafield: 'section', text: 'Section', width: 60 },
                {
                    datafield: 'doj',
                    text: 'Date of Joining',
                    width: 140,
                    cellsformat: 'dd-MMM-yyyy',
                    cellsalign: 'center'
                },
                { datafield: 'qualification', text: 'Qualification', width: 120 },
                { datafield: 'cl', text: 'CL', width: 80, cellsalign: 'right' },
                { datafield: 'sl', text: 'SL', width: 80, cellsalign: 'right' },
                { datafield: 'el', text: 'EL', width: 80, cellsalign: 'right' },
                { datafield: 'coffList', text: 'C-Off', width: 80, cellsalign: 'right' },
                { datafield: 'created', text: 'Created', width: 140, hidden: true },
                { datafield: 'createdBy', text: 'Created By', width: 120, hidden: true },
                {
                    datafield: 'imageUrl',
                    text: 'Image',
                    align: 'center',
                    width: 120,
                    cellsrenderer: function (row, columnfield, value) {
                        if (value && value.trim() !== "") {
                            return `
                                <div style="text-align:center;">
                                    <img src="${value}" alt="Employee" 
                                         style="width:35px;height:35px;border-radius:50%;object-fit:cover;">
                                </div>`;
                        } else {
                            return `<div style="text-align:center;">-</div>`;
                        }
                    }
                }
            ]
        });
    }

    popEmployeeData();

    $("#save").on('click', function () {
        const selectedIndexes = $("#empdet").jqxGrid('getselectedrowindexes');
        if (!selectedIndexes.length) {
            toastr.warning("Please select at least one record to save!");
            return;
        }

        function esc(val) {
            if (val === null || val === undefined) return '';
            return String(val).replace(/'/g, "''");
        }

        // ✅ Format date as YYYY-MM-DD (no time)
        function sqlDateLiteral(val) {
            if (!val) return "NULL";

            let d = val instanceof Date ? val : new Date(val);
            if (isNaN(d)) return "NULL";

            const yyyy = d.getFullYear();
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const dd = String(d.getDate()).padStart(2, '0');

            return `'${yyyy}-${mm}-${dd}'`;
        }

        let sqlBatch = "";

        selectedIndexes.forEach(i => {
            const row = $("#empdet").jqxGrid('getrowdata', i);
            if (!row) return;

            sqlBatch += `
        UPDATE Empdet
        SET
            EmpID = '${esc(row.empID)}',
            NameOfEmployee = '${esc(row.nameOfEmployee)}',
            Designation = '${esc(row.designation)}',
            Department = '${esc(row.department)}',
            DOJ = ${sqlDateLiteral(row.doj)},
            Qualification = '${esc(row.qualification)}',
            CL = ${row.cl || 0},
            SL = ${row.sl || 0},
            EL = ${row.el || 0},
            CoffList = ${row.coffList || 0},
            ImageUrl = '${esc(row.imageUrl)}'
        WHERE ID = ${row.id};
        `;
        });

        if (!sqlBatch.trim()) {
            toastr.error("No valid rows to update!");
            return;
        }

        $.ajax({
            type: "POST",
            url: '/Common/GetExec',
            data: { Name: sqlBatch },
            success: function () {
                toastr.success("Employee details updated successfully!");
                setTimeout(() => {
                    window.location = "/production/Empdetails";
                }, 1000);
            },
            error: function (xhr) {
                toastr.error("Save failed: " + xhr.responseText);
            }
        });
    });



});

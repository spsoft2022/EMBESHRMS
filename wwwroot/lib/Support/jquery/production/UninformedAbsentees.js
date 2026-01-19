$(document).ready(function () {

    let gridLoaded = false;

    function showLoader() { $("#loader").show(); }
    function hideLoader() { $("#loader").hide(); }

    $("#empdet").jqxGrid({
        width: '100%',
        height: 500,
        pageable: true,
        sortable: true,
        filterable: true,
        showfilterrow: true,
        columnsResize: true,
        columns: [
            { datafield: 'id', text: 'ID', width: 60 },
            { datafield: 'empID', text: 'Employee ID', width: 120 },
            { datafield: 'nameOfEmployee', text: 'Employee Name', width: 160 },
            { datafield: 'designation', text: 'Designation', width: 130 },
            { datafield: 'department', text: 'Department', width: 130 },
            { datafield: 'section', text: 'section', width: 60 },
            { datafield: 'doj', text: 'DOJ', cellsformat: 'dd-MMM-yyyy', width: 140 },
            { datafield: 'qualification', text: 'Qualification', width: 120 },
            { datafield: 'cl', text: 'CL', width: 80 },
            { datafield: 'sl', text: 'SL', width: 80 },
            { datafield: 'el', text: 'EL', width: 80 },
            { datafield: 'coffList', text: 'C-Off', width: 80 },
            { datafield: 'employeetype', text: 'Section', width: 120 },
            {
                datafield: 'imageUrl',
                text: 'Image',
                width: 120,
                cellsrenderer: function (row, col, value) {
                    if (!value) return "-";
                    return `<img src="${value}" style="width:30px;height:30px;border-radius:50%;">`;
                }
            }
        ]
    });

    $("#empdet").on("bindingcomplete", function () {
        gridLoaded = true;
        hideLoader();  
    });

    popEmployeeData();

    function popEmployeeData() {

        showLoader();  

        var source = {
            datatype: "json",
            url: '/production/Get_Employees_Absent_3Days',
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
                { name: 'imageUrl', type: 'string' },
                { name: 'employeetype', type: 'string' }
            ]
        };

        var dataAdapter = new $.jqx.dataAdapter(source, {
            loadComplete: function () { hideLoader(); },
            loadError: function () { hideLoader(); }
        });

        $("#empdet").jqxGrid({ source: dataAdapter });
    }

    $("#export").on("click", function () {

        if (!gridLoaded) {
            alert("Please wait... Data is still loading.");
            return;
        }

        showLoader();  

        setTimeout(function () {
            $("#empdet").jqxGrid('exportdata', 'xlsx', "Employee_Report", {
                autoColumnWidth: true,
                hiddenColumns: ['imageUrl']
            });

            hideLoader();  
        }, 300);
    });

});

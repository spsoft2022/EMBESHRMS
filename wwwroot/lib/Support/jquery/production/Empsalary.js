$(document).ready(function () {

    var ttheme = "base";

    var roleOptions = ["All", "Contract", "On Role"];
    $("#role").jqxDropDownList({
        source: roleOptions,
        placeHolder: "Select",
        selectedIndex: 0,
        width: '100%',
        height: 30
    });

    $("#fromdate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });
    $("#todate").jqxDateTimeInput({ width: 180, height: 30, theme: ttheme });
    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });
    function showLoader() {
        $("#loader").show();
    }

    function hideLoader() {
        $("#loader").hide();
    }
    $("#export").click(function () {
        $("#empsalarygrid").jqxGrid('exportdata', 'xlsx', 'Employee monthly data');
    });

    var compSource = {
        datatype: "array",
        localdata: [],
        datafields: []
    };

    var compAdapter = new $.jqx.dataAdapter(compSource, {
        autoBind: false,
        beforeLoadComplete: function (records) {

            // 🔹 Force numeric conversion (VERY IMPORTANT)
            records.forEach(function (row) {
                for (var key in row) {
                    if (row[key] !== null && row[key] !== "" && !isNaN(row[key])) {
                        row[key] = parseFloat(row[key]);
                    }
                }
            });

            return records;
        }
    });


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
    function rebuildGrid(data) {

        if (!data || data.length === 0) {
            $("#empsalarygrid").jqxGrid('clear');
            return;
        }

        var sample = data[0];
        var allFields = Object.keys(sample);

        compSource.datafields = allFields.map(function (field) {
            return {
                name: field,
                type: typeof sample[field] === "number" ? "number" : "string"
            };
        });

        var columns = allFields.map(function (field) {
            var isNumber = typeof sample[field] === "number";

            return {
                text: field.replace(/_/g, ' ').toUpperCase(),
                datafield: field,
                width: 80,
                minwidth: 80,
                align: 'center',
                cellsalign: 'left',
                cellsformat: isNumber ? 'n2' : ''
                //cellsrenderer: !isNumber ? statusCellRenderer : null
            };
        });

        compSource.localdata = data;
        compAdapter.dataBind();

        $("#empsalarygrid").jqxGrid({
            width:"100%",
            source: compAdapter,
            columns: columns,
            filterable: true,
            showfilterrow: true,
            sortable: true,
            selectionmode: 'singlecell',
            columnsresize: true,
            pageable: true

        });

        $("#empsalarygrid").jqxGrid('updatebounddata');
    }


    function statusCellRenderer(row, column, value, defaultHtml) {
        if (!value) return defaultHtml;

        var v = value.toString().toUpperCase();
        var color = "";
        var textColor = "white";

        switch (v) {
            case "WO":
                color = "#FFD700"; // Yellow
                textColor = "black";
                break;
            case "P":
                color = "#28a745"; // Green
                break;
            case "A":
                color = "#dc3545"; // Red
                break;
            case "WOP":
                color = "#007bff"; // Blue
                break;
            default:
                return defaultHtml;
        }

        return `
        <div style="
            background-color:${color};
            color:${textColor};
            height:100%;
            width:100%;
            display:flex;
            align-items:center;
            justify-content:center;
            font-weight:bold;
        ">
            ${value}
        </div>`;
    }



    function formatDate(d) {
        return d.getFullYear() + '-' +
            String(d.getMonth() + 1).padStart(2, '0') + '-' +
            String(d.getDate()).padStart(2, '0');
    }

    function loadComponentData() {

        var from = $("#fromdate").jqxDateTimeInput('getDate');
        var to = $("#todate").jqxDateTimeInput('getDate');
        var role = getDropDownText('#role');

        if (!from || !to) return;

        showLoader();  

        $.ajax({
            url: '/Production/Getempsalarydata',
            method: 'GET',
            data: {
                FromDate: formatDate(from),
                ToDate: formatDate(to),
                role: role
            },
            success: function (res) {
                console.log("Data received:", res);
                rebuildGrid(res || []);
                hideLoader();  
            },
            error: function (err) {
                console.error("Error loading data", err);
                rebuildGrid([]);
                hideLoader();  
            }
        });
    }

    $("#role").on('change', loadComponentData);
    $("#fromdate").on('change', loadComponentData);
    $("#todate").on('change', loadComponentData);

    loadComponentData();
});

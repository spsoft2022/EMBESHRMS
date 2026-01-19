$(document).ready(function () {
    ttheme = "darkblue";




    function usergrid() {
        var source = {
            datatype: "json",
            datafields: [


                { name: 'userName', type: 'string' },
                { name: 'useremail', type: 'string' },
                { name: 'empId', type: 'string' },
                { name: 'department', type: 'string' },
            ],


            async: false,
            url: '/Masters/getusersdepts',

        };
        var dataAdapter = new $.jqx.dataAdapter(source, {
            contentType: 'application/json; charset=utf-8',

            loadComplete: function (data) {
                console.log(" Data loaded from backend:", data);
            },

            loadError: function (xhr, status, error) {
                console.error("❌ Error loading data:", error);
                console.log("Status:", status);
                console.log("XHR response:", xhr.responseText);
            }
        });

       

        $('#usersgrid').jqxGrid(

            {

                width: '100%',
                theme: ttheme,
                height: 350,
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
                enabletooltips: true,
                selectionmode: 'singlecell',
                columns: [


                    { datafield: 'userName', text: 'User Name', width: 220, cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'useremail', text: 'User Email', width: 350, cellsalign: 'left', editable: false },
                    { datafield: 'empId', text: 'EmpId', width: 250, cellsalign: 'left', editable: false },
                    { datafield: 'department', text: 'Department', width: 320, cellsalign: 'left', editable: false },


                ]

            }
        );


    }


    usergrid();
});

$(document).ready(function () {


    function popgridup() {
        var source = {
            datatype: "xml",
            datafields: [

                { name: 'id', type: 'number' },
                { name: 'imgpath', type: 'string' },
                { name: 'nameeq', type: 'string' },
                { name: 'FileNames', type: 'string' },

            ],



            async: false,
            record: 'offerimgdet',
            url: '/Reports/getofferimgdetreport',
        };
        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });


        var imagerenderer2 = function (row, datafield, value) {
            return '<img style="margin-left: 0.01px;" height="30" width="30" src="/lib/Support/images/downlogo.png"/>';
        }
        var imagerenderer1 = function (row, datafield, value) {
            return '<img style="margin-left: 0.01px;" height="19" width="29" src="/lib/Support/images/delete.svg?versopm=1.01"/>';
        }


        $('#calibrationreport').jqxGrid(

            {

                width: '100%',
                height: 400,
                source: dataAdapter,
                pageable: true,
                columnsResize: true,
                sortable: true,
                columnsHeight: 30,
                filterable: true,
                showfilterrow: true,
                editable: true,
                autoshowfiltericon: true,
                enabletooltips: true,
                selectionmode: 'singlecell',
                columns: [


                    { datafield: 'id', text: 'ID', cellsalign: 'left', editable: false, hidden: false },
                    { datafield: 'nameeq', text: 'Name', cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'imgpath', text: 'Path', cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'FileNames', text: 'Download File', editable: false, cellsalign: 'center', cellsrenderer: imagerenderer2, },
                    { datafield: 'Delete', text: 'Delete', width: 50, editable: false, cellsalign: 'center', cellsrenderer: imagerenderer1, },

                ]

            }
        );

    }
    popgridup();

    $('#calibrationreport').on('cellclick', function (event) {


        if (event.args.datafield == "FileNames") {

            var dfatt1path = $('#calibrationreport').jqxGrid('getcellvalue', event.args.rowindex, 'imgpath');
            var dfatt1name = $('#calibrationreport').jqxGrid('getcellvalue', event.args.rowindex, 'nameeq');

            if (dfatt1name === undefined || dfatt1path === undefined) {

            }
            else {

                document.getElementById("urlclick").innerHTML = "Download <a id='tclick' href='../" + dfatt1path + "' target='_blank'><span style='font-size:14px;font-weight:bold;'>" + dfatt1name + "</span></a>";
                document.getElementById("tclick").click();


            }


        };
        if (event.args.datafield == "Delete") {

            var dfatt1path = $('#calibrationreport').jqxGrid('getcellvalue', event.args.rowindex, 'id');
            var result = "";
            result = "Update uploadoffer set valstatus = 'N' where id='" + dfatt1path + "' and refid = '" + document.getElementById("calid").innerHTML + "';";
            $.ajax(
                {
                    type: "POST",  
                    url: '/Common/GetExec', 
                    data: {
                        Name: result,
                    },
                    success: function (data) {
                        alert("Record Deleted!!!!!")

                        popgridup();





                    },

                }
            );


        };


    });



});

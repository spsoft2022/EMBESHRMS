$(document).ready(function () {


    var ttheme = "";
    var tdate = "";


    function Calibration() {
        var source = {
            datatype: "json",   // FIXED
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'documentnumber', type: 'string' },
                { name: 'documenttype', type: 'string' },
                { name: 'remarks', type: 'string' },
                { name: 'createddate', type: 'date' }
            ],
            url: '/Reports/getcalibration'
        };

        const dataAdapter = new $.jqx.dataAdapter(source, {
            contentType: 'application/json; charset=utf-8',
            loadComplete: function (data) {
                console.log("Grid Data Loaded:", data);
            },
            loadError: function (xhr, status, error) {
                console.error("Error loading data: ", error);
            }
        });

        var imagerenderer2 = function (row, datafield, value) {
            return '<img height="19" width="29" src="/lib/Support/images/edit.svg"/>';
        };

        var imagerenderer5 = function (row, datafield, value) {
            return '<img height="19" width="29" src="/lib/Support/images/Attach.svg"/>';
        };

        $('#Calibgrid').jqxGrid({
            width: '100%',
            theme: ttheme,
            height: 500,
            source: dataAdapter,
            pageable: true,
            pagesize: 50,
            pagesizeoptions: ['10', '20', '30', '50'],
            columnsResize: true,
            sortable: true,
            columnsHeight: 30,
            filterable: true,
            showfilterrow: true,
            editable: true,
            autoshowfiltericon: true,
            selectionmode: 'singlecell',
            columns: [
                { datafield: 'edit', text: 'Edit', width: 50, editable: false, cellsrenderer: imagerenderer2 },
                { datafield: 'printqr', text: 'Print QR', width: 50, editable: false, cellsrenderer: imagerenderer5 },
                { datafield: 'id', text: 'Sl.No.', width: 60, align: 'center', cellsalign: 'left', editable: false },
                { datafield: 'documentnumber', text: 'Document Number', width: '15%', align: 'center', cellsalign: 'left' },
                { datafield: 'documenttype', text: 'Document Type', width: '15%', align: 'center', cellsalign: 'left' },
                { datafield: 'createddate', text: 'Created Date', width: '10%', align: 'center', cellsalign: 'left', cellsformat: 'dd/MM/yyyy' },
                { datafield: 'remarks', text: 'Remarks', align: 'center', cellsalign: 'left' }
            ]
        });
    }

    Calibration();


    // function Calibration() {
    //     var source = {
    //         datatype: "xml",
    //         datafields: [

    //             { name: 'Instr_Sl_No', type: 'string' },
    //             { name: 'Dept', type: 'string' },
    //             { name: 'Stage_of_use', type: 'string' },


    //             { name: 'Owner', type: 'string' },
    //             { name: 'CALFreq', type: 'string' },

    //             { name: 'CAL_DATE', type: 'DateTime' },


    //             { name: 'ALERT_CAL', type: 'string' },
    //             { name: 'CALDUE_DATE', type: 'DateTime' },

    //             { name: 'Cal_Agency', type: 'string' },

    //             { name: 'MANUFACTURER_MANUAL', type: 'string' },
    //             { name: 'CALIBRATION_REPORT ', type: 'string' },

    //             { name: 'Cal_Status', type: 'string' },
    //             { name: 'Calreport_verifiedby', type: 'string' },
    //             { name: 'Dateof_reportverification', type: 'string' },
    //             { name: 'Logged_By', type: 'string' },

    //             { name: 'Login_Date', type: 'string' },
    //             { name: 'DISPOSED_BY', type: 'string' },



    //             { name: 'DISPOSED_DATE', type: 'DateTime' },
    //             { name: 'Additional_Comments', type: 'string' },
    //             { name: 'remarks', type: 'string' },



    //            // Instr Sl.No.Dept	Stage of use	Owner	CAL Freq.CAL DATE	ALERT CAL 	CAL DUE DATE	Cal.Agency	MANUFACTURER MANUAL	CALIBRATION REPORT 	Cal.Status	Cal report verified by(name)	Date of report verification	Logged By	Login Date	DISPOSED BY 	DISPOSED DATE	Additional Comments	Remarks


    //         ],
    //         async: false,
    //         record: 'getcalib',
    //         url: '/Report/getgridcalib',

    //     };



    //var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });


    //     $('#Calibgrid').jqxGrid(

    //         {

    //             width: '1500',
    //             theme: ttheme,
    //             height: 500,
    //             source: dataAdapter,
    //             pageable: true,
    //             pagesize: 50,
    //             pagesizeoptions: ['10', '20', '30', '50'],
    //             columnsResize: true,
    //             sortable: true,
    //             columnsHeight: 30,
    //             filterable: true,
    //             showfilterrow: true,
    //             editable: true,
    //             autoshowfiltericon: true,

    //             //id	lotnumber	ponumber	OPN	endingtime	startingtime	Reel_Status	QUANTITY

    //             selectionmode: 'singlecell',
    //             columns: [

    //                 { datafield: 'Instr_Sl_No', text: 'SL No', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'Dept', text: 'Department', width: '50%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'Stage_of_use', text: 'Stage', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },


    //                 { datafield: 'Owner', text: 'Owner', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'CALFreq', text: 'Cal Frequency', width: '50%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'CAL_DATE', text: 'Cal Date', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'ALERT_CAL', text: 'Atert Cal', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'CALDUE_DATE', text: 'Cal Due Date', width: '50%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'Cal_Agency', text:'Cal Agency', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },


    //                 { datafield: 'MANUFACTURER_MANUAL', text: 'Manufacture Manual', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'CALIBRATION_REPORT', text: 'Calibration Report', width: '50%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'Cal_Status', text: 'Cal Status', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'Calreport_verifiedby', text: 'Verified By', width: '50%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'Dateof_reportverification', text: 'Date of VerificationReport', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },

    //                 { datafield: 'Logged_By', text: 'Status', width: '50%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'Login_Date', text: 'Lot Number', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },

    //                 { datafield: 'DISPOSED_BY', text: 'Status', width: '50%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'DISPOSED_DATE', text: 'Lot Number', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'Additional_Comments', text: 'Status', width: '50%', align: 'center', cellsalign: 'left', editable: true, hidden: false },
    //                 { datafield: 'remarks', text: 'Lot Number', width: '25%', align: 'center', cellsalign: 'left', editable: true, hidden: false },





    //             ]

    //         }
    //     );


    // }

    // Calibration();



    // create new row.



    $("#autoresize1").jqxButton({ width: 150 });
    $("#autoresize1").click(function () {


        $("#Calibgrid").jqxGrid('autoresizecolumns');

    });
    $("#create").jqxButton({ width: 150 });
    $("#create").click(function () {
        var id = "";
        ///$("#Calibgrid").jqxGrid('autoresizecolumns');
        $.ajax(
            {
                type: "POST", //HTTP POST Method  
                url: '/Reports/getidcall', // Controller/View
                data: { //Passing data  
                    id: id //Reading text box values using Jquery

                },

                success: function (finresult) {


                    window.location = "/Reports/Createcalibration"
                    //  $("#save").jqxButton({ disabled: false })




                },
                error: function (request, status, error) {
                    alert(request.responseText);
                    //$("#inprogress").jqxWindow('close');
                }


            }
        );
    });



    //$("#additem").jqxButton({  width: 165, height: 30,});
    //$("#additem").jqxButton({  width: 165, height: 30 });
    //$('#additem').on('click', function (event) {

    //    var rows = $('#Calibgrid').jqxGrid('getrows');
    //    var s = rows.length;

    //    for (var i = 0; i < 1; i++) {

    //        var t = parseFloat(s) + i;


    //        var Quotationnum = "test";//document.getElementById("Qnumber").innerHTML//$("#Qnumber").val();



    //        var data = {
    //            Quotationnum: Quotationnum,


    //        };



    //        $("#Calibgrid").jqxGrid('addrow', null, [i], 'last');
    //        $("#Calibgrid").jqxGrid('setcellvalue', t, "id", t);
    //        $("#Calibgrid").jqxGrid('setcellvalue', t, "ids", parseFloat(t) + 1);


    //    }
    //});

    //$("#additem").jqxButton({width: 165, height: 30, imgSrc: "/lib/Support/images/edit.svg", imgWidth: 30, imgHeight: 30 });
    //var s = 1;
    //$('#additem').on('click', function (event) {

    //    for (var i = 0; i < 1; i++) {


    //        //var Enquirynum = document.getElementById("ponoid").innerHTML;

    //        var Enquirynum = "test";



    //        var data = {
    //            Enquirynum: Enquirynum,


    //        };


    //        $("#Calibgrid").jqxGrid('addrow', null, [i], 'last');
    //        $("#Calibgrid").jqxGrid('setcellvalue', [i], "id", s);

    //        s++;
    //    }
    //});


    $('#Calibgrid').on('cellclick', function (event) {

        if (event.args.datafield == "edit") {

            var id = $('#Calibgrid').jqxGrid('getcellvalue', event.args.rowindex, "id");
            //  itemnameh = $('#Calibgrid').jqxGrid('getcellvalue', event.args.rowindex, "ProductDescription");


            $.ajax(
                {
                    type: "POST", //HTTP POST Method  
                    url: '/Reports/getidcal', // Controller/View
                    data: { //Passing data  
                        id: id //Reading text box values using Jquery

                    },

                    success: function (finresult) {


                        window.location = "/Reports/Createcalibration"
                        //  $("#save").jqxButton({ disabled: false })




                    },
                    error: function (request, status, error) {
                        alert(request.responseText);
                        //$("#inprogress").jqxWindow('close');
                    }


                }
            );


        }


        if (event.args.datafield == "printqr") {

            var id = $('#Calibgrid').jqxGrid('getcellvalue', event.args.rowindex, "id");
            var name = $('#Calibgrid').jqxGrid('getcellvalue', event.args.rowindex, "documentNumber");

            $.ajax(
                {
                    type: "POST", //HTTP POST Method  
                    url: '/Reports/Setattach', // Controller/View
                    data: { //Passing data  
                        id: id, name: name //Reading text box values using Jquery

                    },

                    success: function (finresult) {


                        window.location = "/Reports/Calibrationattach"
                        //  $("#save").jqxButton({ disabled: false })




                    },
                    error: function (request, status, error) {
                        alert(request.responseText);
                        //$("#inprogress").jqxWindow('close');
                    }


                }
            );




        }


    });
});

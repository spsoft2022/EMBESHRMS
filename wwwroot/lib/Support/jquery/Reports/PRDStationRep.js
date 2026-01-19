$(document).ready(function () {
    ttheme = "darkblue";
    theme = "darkblue";
    var prdctnnum = ""; var smtlot = ""; var lotnumm = "";


    $("#submit").jqxButton({ width: 100, height: 25, theme: ttheme });

    $('#submit').on('click', function () {


        prdctnnum = $("#Prodctinnum").val();


        //  popsmtpo(prdctnnum);
        popsmtpo(prdctnnum);
        popsmtpodet("abc");
        poptestpo("abc");

    });





    function popprdord() {
        var source = {
            datatype: "xml",
            datafields: [

                //  { name: 'category', type: 'string' },
                { name: 'prdnumber', type: 'string' },
                //  { name: 'docentry', type: 'float' },

            ],
            async: false,
            record: 'getprdnum',
            url: '/Production/getmaterialProd',


        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });


        $("#Prodctinnum").jqxDropDownList({
            source: dataAdapter, displayMember: "prdnumber", valueMember: "prdnumber", width: 250, height: 25, placeHolder: "Select", theme: ttheme, checkboxes: false, filterable: true, searchMode: 'contains'
        });

    }

    popprdord();


    function popsmtpo(productionno) {
        var source = {
            datatype: "xml",
            datafields: [

                { name: 'ponumber', type: 'string' },
                { name: 'WorkOrderNumber', type: 'float' },
                { name: 'lotnum', type: 'float' },
                { name: 'TargetQty', type: 'float' }


            ],
            async: false,
            record: 'getsmtpodet',
            url: '/Reports/getsmtpodet',
            data: {
                featureClass1: JSON.stringify(productionno),
                // featureClass2: JSON.stringify(mpn),
                style: "full",
                maxRows: 50
            },
            formatdata: function (data) {
                return {
                    productionno: data.featureClass1,
                    //  mpn: data.featureClass2,


                }
            },
        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        var imagerenderer3 = function (row, datafield, value) {
            return '<img style="margin-left: 0.01px;" height="19" width="29" src="/lib/Support/images/book.jpg"/>';
        }

        $('#smtpogrid').jqxGrid(
            {
                width: '100%',
                theme: ttheme,
                autoheight: true,
                source: dataAdapter,
                pageable: false,
                columnsResize: true,
                sortable: true,
                columnsHeight: 30,
                filterable: true,
                showfilterrow: true,
                editable: false,
                enabletooltips: true,
                selectionmode: 'singlecell',
                columns: [

                    //  { datafield: 'potype', text: 'PO Type', width: 100, cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'WorkOrderNumber', text: 'Production Number', cellsalign: 'right', editable: false },
                    { datafield: 'ponumber', text: 'SMT PO Number', cellsalign: 'right', editable: false },
                    { datafield: 'lotnum', text: 'SMT Lot Number', cellsalign: 'right', editable: false },
                    { datafield: 'TargetQty', text: 'Open', cellsalign: 'right', editable: false },

                ]

            }
        );
    }

    function poptestpo(smtlot) {
        var source = {
            datatype: "xml",
            datafields: [

                { name: 'testpo', type: 'string' },
                { name: 'smtpo', type: 'string' },
                { name: 'smtlot', type: 'string' },
                { name: 'smtqty', type: 'string' },
                { name: 'testlot', type: 'string' },
                { name: 'testqty', type: 'float' }


            ],
            async: false,
            record: 'gettestpodet',
            url: '/Reports/gettestpodet',
            data: {
                featureClass1: JSON.stringify(smtlot),
                // featureClass2: JSON.stringify(mpn),
                style: "full",
                maxRows: 50
            },
            formatdata: function (data) {
                return {
                    smtlot: data.featureClass1,
                    //  mpn: data.featureClass2,


                }
            },
        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        var imagerenderer3 = function (row, datafield, value) {
            return '<img style="margin-left: 0.01px;" height="19" width="29" src="/lib/Support/images/book.jpg"/>';
        }

        $('#testpogrid').jqxGrid(
            {
                width: '98%',
                theme: ttheme,
                autoheight: true,
                source: dataAdapter,
                pageable: false,
                columnsResize: true,
                sortable: true,
                columnsHeight: 30,
                filterable: true,
                showfilterrow: true,
                editable: false,
                enabletooltips: true,
                selectionmode: 'singlecell',
                columns: [

                    //  { datafield: 'potype', text: 'PO Type', width: 100, cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'smtpo', text: 'SMT PO Number', width: 100, cellsalign: 'right', editable: false },
                    { datafield: 'smtlot', text: 'SMT Lot Number', width: 100, cellsalign: 'right', editable: false },
                    { datafield: 'smtqty', text: 'SMT LOt Quantity', width: 100, cellsalign: 'right', editable: false },
                    { datafield: 'testpo', text: 'Test PO Number', width: 100, cellsalign: 'right', editable: false },
                    { datafield: 'testlot', text: 'Test Lot Number', width: 100, cellsalign: 'right', editable: false },
                    { datafield: 'testqty', text: 'Test Lot Quantity', width: 150, cellsalign: 'right', editable: false },

                ]

            }
        );
    }


    function popsmtpodet(lotnum) {
        var source = {
            datatype: "xml",
            datafields: [

                { name: 'Flow', type: 'string' },
                { name: 'lotnum', type: 'string' },
                { name: 'Input', type: 'float' },

                { name: 'Pass', type: 'float' },

                { name: 'Fail', type: 'float' },

                { name: 'Pending', type: 'float' },


                { name: 'StartDate', type: 'date' }

            ],
            async: false,
            record: 'getprdstationrepnewdet',
            url: '/Reports/getprdstationrepnewdet',
            data: {
                featureClass1: JSON.stringify(lotnum),
                // featureClass2: JSON.stringify(mpn),
                style: "full",
                maxRows: 50
            },
            formatdata: function (data) {
                return {
                    lotnum: data.featureClass1,
                    //  mpn: data.featureClass2,


                }
            },
        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });



        var imagerenderer3 = function (row, datafield, value) {
            return '<img style="margin-left: 0.01px;" height="19" width="29" src="/lib/Support/images/book.jpg"/>';
        }

        $('#prodcgrid').jqxGrid(
            {
                width: '100%',
                theme: ttheme,
                autoheight: true,
                source: dataAdapter,
                pageable: false,
                columnsResize: true,
                sortable: true,
                columnsHeight: 30,
                filterable: true,

                showfilterrow: true,
                editable: false,
                enabletooltips: true,
                selectionmode: 'multiplecellsadvanced',
                columns: [
                    //{
                    //    datafield: 'ID', text: 'ID', width: 110, cellsalign: 'right'
                    //},
                    //   { datafield: 'details', text: 'Details', width: 45, editable: false, cellsalign: 'left', columntype: 'button', cellsrenderer: imagerenderer3 },
                    //    { datafield: 'transp', text: 'Transfer Production Number ', width: 45, editable: false, cellsalign: 'left', columntype: 'button', cellsrenderer: imagerenderer3 },



                    //@toprd prdnumber,a.prditem,a.itemcode,a.transferqty-reqqty, grnno,
                    //@newdocnm docnumber, a.batchnumber, a.dc, a.mpn



                    { datafield: 'lotnum', text: 'Lot Number', width: 100, cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'Flow', text: 'Flow', width: 100, cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'StartDate', text: 'Date', width: 100, cellsalign: 'center', cellsformat: 'dd-MM-yyyy', editable: false },

                    { datafield: 'Input', text: 'Input', width: 100, cellsalign: 'right', editable: false },


                    { datafield: 'Pass', text: 'Pass', width: 100, cellsalign: 'right', editable: false },

                    { datafield: 'Fail', text: 'Fail', width: 100, cellsalign: 'right', editable: false },

                    { datafield: 'Pending', text: 'Pending', width: 100, cellsalign: 'right', editable: false },


                ]

            }
        );
    }
    //  popgrnpo

    function poptestpodet(lotnum) {
        var source = {
            datatype: "xml",
            datafields: [

                { name: 'Flow', type: 'string' },
                { name: 'lotnum', type: 'string' },
                { name: 'Input', type: 'float' },

                { name: 'Pass', type: 'float' },

                { name: 'Fail', type: 'float' },

                { name: 'Pending', type: 'float' },


                { name: 'StartDate', type: 'date' }


            ],
            async: false,
            record: 'getprdstanonsmtnewdet',
            url: '/Reports/getprdstanonsmtnew',
            data: {
                featureClass1: JSON.stringify(lotnum),
                // featureClass2: JSON.stringify(mpn),
                style: "full",
                maxRows: 50
            },
            formatdata: function (data) {
                return {
                    lotnum: data.featureClass1,
                    //  mpn: data.featureClass2,


                }
            },
        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });





        var imagerenderer3 = function (row, datafield, value) {
            return '<img style="margin-left: 0.01px;" height="19" width="29" src="/lib/Support/images/book.jpg"/>';
        }

        $('#testcgrid').jqxGrid(
            {
                width: '100%',
                theme: ttheme,
                //   height: 500,
                autoheight: true,
                source: dataAdapter,
                pageable: true,
                columnsResize: true,
                sortable: true,
                columnsHeight: 30,
                filterable: true,
                showfilterrow: true,
                editable: false,
                enabletooltips: true,
                selectionmode: 'multiplecellsadvanced',
                columns: [
                    //{
                    //    datafield: 'ID', text: 'ID', width: 110, cellsalign: 'right'
                    //},
                    //   { datafield: 'details', text: 'Details', width: 45, editable: false, cellsalign: 'left', columntype: 'button', cellsrenderer: imagerenderer3 },
                    //    { datafield: 'transp', text: 'Transfer Production Number ', width: 45, editable: false, cellsalign: 'left', columntype: 'button', cellsrenderer: imagerenderer3 },



                    //@toprd prdnumber,a.prditem,a.itemcode,a.transferqty-reqqty, grnno,
                    //@newdocnm docnumber, a.batchnumber, a.dc, a.mpn



                    { datafield: 'lotnum', text: 'Lot Number', width: 100, cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'Flow', text: 'Flow', width: 100, cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'StartDate', text: 'Date', width: 100, cellsalign: 'center', cellsformat: 'dd-MM-yyyy', editable: false },

                    { datafield: 'Input', text: 'Input', width: 100, cellsalign: 'right', editable: false },


                    { datafield: 'Pass', text: 'Pass', width: 100, cellsalign: 'right', editable: false },

                    { datafield: 'Fail', text: 'Fail', width: 100, cellsalign: 'right', editable: false },

                    { datafield: 'Pending', text: 'Pending', width: 100, cellsalign: 'right', editable: false },  //    { datafield: 'StartDate', text: 'Date', width: '10%', cellsalign: 'center', cellsformat: 'dd/MM/yyyy hh:mm:ss', editable: false },



                ]

            }
        );
    }

    $('#Prodctinnum').on('select', function (event) {

        var args = event.args;

        var index = args.index;
        var item = args.item;
        prdctnnum = item.value;
        popsmtpo("abc");
        poptestpo("abc");
        popsmtpodet("abc");
        $("#testcgrid").jqxGrid('clear');
    });





    $('#testcgrid').on('cellclick', function (event) {
        if (event.args.datafield == "Pass") {

            var qty = $('#testcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Pass');
            var flowh = $('#testcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Flow');

            if (parseFloat(qty) > 0) {
                nonsmtgrid(flowh, lotnumm, "Pass");

                $("#Passpop").jqxWindow('open');
            }

        };
        if (event.args.datafield == "Fail") {

            var qty = $('#testcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Pass');
            var flowh = $('#testcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Flow');

            if (parseFloat(qty) > 0) {
                nonsmtgrid(flowh, lotnumm, "Fail");

                $("#Passpop").jqxWindow('open');
            }

        };


    });



    $('#prodcgrid').on('cellclick', function (event) {
        if (event.args.datafield == "Pass") {

            var ordname = prdctnnum;//$('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'BatchName');
            var qty = $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Pass');
            var flowh = $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Flow');

            if (parseFloat(qty) > 0) {
                passgrid(ordname, "Pass", flowh);

                $("#Passpop").jqxWindow('open');
            }

        };
        if (event.args.datafield == "Fail") {

            var ordname = prdctnnum;//$('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'BatchName');
            var qty = $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Fail');
            var flowh = $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Flow');

            if (parseFloat(qty) > 0) {
                passgrid(ordname, "Fail", flowh);

                $("#Passpop").jqxWindow('open');
            }

        };

        if (event.args.datafield == "Pending") {

            var ordname = prdctnnum;
            var qty = $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Pending');
            var flowh = $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Flow');

            if (parseFloat(qty) > 0) {
                passgrid(ordname, "Pending", flowh);

                $("#Passpop").jqxWindow('open');
            }

        };
        //if (event.args.datafield == "Hold") {

        //    var ordname = prdctnnum;// $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'BatchName');
        //    var qty = $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Hold');
        //    if (parseFloat(qty) > 0) {
        //        passgrid(ordname, "Hold");

        //        $("#Passpop").jqxWindow('open');
        //    }

        //};

        if (event.args.datafield == "Open") {

            var ordname = prdctnnum;//$('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'BatchName');
            var qty = $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Open');
            var flowh = $('#prodcgrid').jqxGrid('getcellvalue', event.args.rowindex, 'Flow');


            if (parseFloat(qty) > 0) {
                passgrid(ordname, "open", flowh);

                $("#Passpop").jqxWindow('open');
            }

        };
    });




    $('#smtpogrid').on('cellclick', function (event) {
        if (event.args.datafield == "lotnum") {

            var value = event.args.value;
            poptestpo(value)
            popsmtpodet(value)
            smtlot = value;
            //  smtlot = ""; var lotnumm
        };

    });

    $('#testpogrid').on('cellclick', function (event) {
        if (event.args.datafield == "testlot") {

            var value = event.args.value;
            poptestpodet(value)
            lotnumm = value;

        };

    });






    $("#export").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#export").click(function () {
        // $("#prodcgrid").jqxGrid('exportdata', 'xlsx', 'Production_Data');smtlot = ""; var lotnumm

        window.location = '/Reports/GetPRDStation_Reports?ponum=' + prdctnnum + '&&lotnum=' + lotnumm + '&&smtlot=' + smtlot;
    });







    $("#Passpop").jqxWindow({
        width: '85%', height: 500, theme: ttheme, resizable: true, isModal: true, autoOpen: false, cancelButton: $("#Cancel"), modalOpacity: 0.6
    });




    function passgrid(OrderName, completeqty, operation) {
        var source = {
            datatype: "xml",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'OrderName', type: 'string' },
                { name: 'SerialNo', type: 'string' },
                { name: 'PPID', type: 'string' },
                { name: 'CurrentOperation', type: 'string' },
                { name: 'FaultCode', type: 'string' },
                { name: 'Reason', type: 'string' },
                { name: 'Txn_Date', type: 'date' },
                { name: 'CompletedDate', type: 'date' },
                //     { name: 'StartDate', type: 'date' },


            ],

            async: false,
            record: 'jobpassModel',
            url: '/Reports/GetCompleteBatchQty',
            data: {
                featureClass1: JSON.stringify(OrderName),
                featureClass2: JSON.stringify(completeqty),
                featureClass3: JSON.stringify(operation),

                style: "full",
                maxRows: 50
            },
            formatdata: function (data) {
                return {
                    OrderName: data.featureClass1,
                    completeqtyr: data.featureClass2,
                    operation: data.featureClass3


                }
            },
        };
        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });


        // create Tree Grid
        $('#passgrid').jqxGrid(
            {
                /*width: '100%',*/
                theme: ttheme,

                width: "100%",

                source: dataAdapter,

                pageable: true,

                autoheight: true,
                pagesize: 10,
                columnsResize: true,
                sortable: true,
                columnsHeight: 25,
                filterable: true,
                showfilterrow: true,
                editable: false,
                selectionmode: 'multiplecellsadvanced',
                columns: [


                    { datafield: 'id', text: 'ID', cellsalign: 'left', editable: false },
                    { datafield: 'OrderName', text: 'BatchName', cellsalign: 'left', editable: false },
                    { datafield: 'SerialNo', text: 'Serial Number', cellsalign: 'left', editable: false },
                    { datafield: 'CurrentOperation', text: 'Current Operation', cellsalign: 'left', editable: false },
                    { datafield: 'FaultCode', text: 'Fault Code', cellsalign: 'left', editable: false },
                    { datafield: 'Reason', text: 'Reason', cellsalign: 'left', editable: false },

                    { datafield: 'Txn_Date', text: 'Created', cellsalign: 'center', cellsformat: 'dd/MM/yyyy', editable: false },
                    //       { datafield: 'StartDate', text: 'Start Date', width: '10%', cellsalign: 'center', cellsformat: 'dd/MM/yyyy hh:mm:ss', editable: false },

                    { datafield: 'CompletedDate', text: 'Completed Date', cellsalign: 'center', cellsformat: 'dd/MM/yyyy', editable: false },

                ],
            });


    }

    function nonsmtgrid(station, lotnum, result) {
        var source = {
            datatype: "xml",
            datafields: [
                { name: 'id', type: 'int' },
                { name: 'barcode', type: 'string' },
                { name: 'created', type: 'date' },
                //     { name: 'StartDate', type: 'date' },


            ],

            async: false,
            record: 'getnonsmtdet',
            url: '/Reports/getnonsmtdet',
            data: {
                featureClass1: JSON.stringify(station),
                featureClass2: JSON.stringify(lotnum),
                featureClass3: JSON.stringify(result),

                style: "full",
                maxRows: 50
            },
            formatdata: function (data) {
                return {
                    station: data.featureClass1,
                    lotnum: data.featureClass2,
                    result: data.featureClass3


                }
            },
        };
        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });


        // create Tree Grid
        $('#passgrid').jqxGrid(
            {
                /*width: '100%',*/
                theme: ttheme,

                width: "100%",

                source: dataAdapter,

                pageable: true,

                autoheight: true,
                pagesize: 10,
                columnsResize: true,
                sortable: true,
                columnsHeight: 25,
                filterable: true,
                showfilterrow: true,
                editable: false,
                selectionmode: 'multiplecellsadvanced',
                columns: [


                    { datafield: 'id', text: 'ID', cellsalign: 'left', editable: false },
                    { datafield: 'barcode', text: 'Barcode', cellsalign: 'left', editable: false },
                    { datafield: 'created', text: 'Date', cellsalign: 'center', cellsformat: 'dd/MM/yyyy hh:mm:ss', editable: false },
                    //       { datafield: 'StartDate', text: 'Start Date', width: '10%', cellsalign: 'center', cellsformat: 'dd/MM/yyyy hh:mm:ss', editable: false },


                ],
            });


    }



    $("#exportt").jqxButton({ width: 100, height: 25, theme: ttheme });
    $("#exportt").click(function () {
        $("#passgrid").jqxGrid('exportdata', 'xlsx', 'Production_Data');


    });


    $("#autoresize1").jqxButton({ width: 150 });
    $("#autoresize1").click(function () {
        $("#smtpogrid").jqxGrid('autoresizecolumns');
        $("#testpogrid").jqxGrid('autoresizecolumns');
        $("#prodcgrid").jqxGrid('autoresizecolumns');
        $("#testcgrid").jqxGrid('autoresizecolumns');
    });


});


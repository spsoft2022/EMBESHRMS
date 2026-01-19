//name,model,make,instr,depart,stage,freq,caldate,alertdate,duedate,calagency,email,status,,,,,,,,,,,,,,
$(document).ready(function () {


    var ttheme = "";
    var tdate = "";
    var idh = "";
   
    $("#doctype").jqxInput({ height: 25, width: 165, theme: ttheme });
    $("#docnum").jqxInput({ height: 25, width: 165, theme: ttheme });

    $('#remarkid').jqxTextArea({
        placeHolder: "Remarks", height: 60, width: 500,

    });

 

    $('#cancel').on('click', function () {
        window.location = "/Reports/Calibration";
    });

    $("#save").on("click", function () {
        // Validation
        if (!$("#docnum").val() || !$("#doctype").val()) {
            toastr.error("Please fill Document Number and Document Type", "Validation Error");
            return;
        }

        function escape(val) {
            return val ? val.toString().replace(/'/g, "''") : '';
        }

        // Build EXEC statement for InsertCreatedCalibration
        const finresult = "EXEC InsertCreatedCalibration '"
            + escape($("#docnum").val()) + "','"
            + escape($("#doctype").val()) + "','"
            + escape($("#remarkid").val()) + "';";

        console.log("Executing:", finresult);

        // Call backend to execute SP
        $.ajax({
            type: "POST",
            url: '/Common/GetExec',   // this should point to your generic SP executor
            data: { Name: finresult },
            dataType: 'text',
            success: function (data) {
                const successMessage = $(data).find('Success').text();
                if (successMessage === 'Success' || data.includes("Success")) {
                    toastr.success("Saved successfully!");
                    setTimeout(() => {
                        window.location = "/Reports/Createcalibration"; // redirect page if needed
                    }, 1000);
                } else {
                    toastr.error("Failed to save record", "Error");
                }
            },
            error: function () {
                toastr.error("Error while saving", "Error");
            }
        });
    });




    //$("#popalert").jqxWindow({
    //    maxWidth: 300, width: 500, height: 500, maxHeight: 200, resizable: false, isModal: true, autoOpen: false, cancelButton: $("#popalertcan"), modalOpacity: 0.6, theme: ttheme
    //});

    //$("#popalertok").jqxButton({ width: 100, height: 29, theme: ttheme });

    //$('#popalertok').on('click', function () {


    //    //if (roleid == "5") {
    //    //    BatchOprn1(document.getElementById("station").innerHTML)
    //    //    $("#batchgrid").jqxGrid('autoresizecolumns');
    //    //}
    //    //else {

    //    //    BatchOprn()
    //    //    $("#batchgrid").jqxGrid('autoresizecolumns');
    //    //}

    //    $("#popalert").jqxWindow('close');

    //});
    ////////////////////////////////
    //function popCustAuto() {




    //    var source = {
    //        datatype: "xml",
    //        datafields: [

    //            { name: 'id', type: 'int' },

    //            { name: 'code', type: 'string', width: 50 },

    //            { name: 'name', type: 'string', width: 50 },
    //            { name: 'model', type: 'string', width: 50 },
    //            { name: 'make', type: 'string' },


    //            { name: 'instr', type: 'string' },
    //            { name: 'depart', type: 'string' },

    //            { name: 'stage', type: 'date' },


    //            { name: 'freq', type: 'string' },
    //            { name: 'caldate', type: 'date' },

    //            { name: 'alertdate', type: 'date' }, { name: 'duedate', type: 'date' },

    //            { name: 'calagency', type: 'string' },
    //            { name: 'email', type: 'string' },

    //            { name: 'statuss', type: 'string' },
    //            { name: 'createdby', type: 'string' },
    //            { name: 'modifiedby', type: 'string' },
    //            { name: 'owners', type: 'string' },



    //            { name: 'remarks', type: 'string' },


    //        ],
    //        async: false,

    //        record: 'getcalibdata',
    //        url: '/Reports/geteditcali',

    //    };

    //    var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });
    //    dataAdapter.dataBind();
    //    var records = dataAdapter.records;



    //    for (var i = 0; i < records.length; i++) {
    //        var row = records[i];


    //        idh = row.id;
    //        ////name,model,make,instr,depart,stage,freq,caldate,alertdate,duedate,calagency,email,statuss,createdby,modifiedby,owners,remarks



    //        $('#name').val(row.name);
    //        $('#code').val(row.name);
    //        $('#model').val(row.model);
    //        $('#make').val(row.make);
    //        $('#instr').val(row.instr);
    //        $('#depart').val(row.depart);
    //        $('#stage').val(row.stage);
    //        $('#freq').val(row.freq);
    //        $('#calagency').val(row.calagency); $('#remarkid').val(row.remarks);
    //        $('#email').val(row.email); $('#status').val(row.statuss); $('#owner').val(row.ownerss);








    //        //alert(row.alertdate);
    //        //alert(row.caldate);
    //        //alert(row.duedate)
    //        $("#alertdate").val(new Date(row.alertdate))

    //        $("#caldate").val(new Date(row.caldate))
    //        $("#duedate").val(new Date(row.duedate))
    //        caldate = $("#caldate").val();
    //        alertdates = $("#alertdate").val();
    //        duedatess = $("#duedate").val();
    //        //     alert($("#caldate").val());
    //        //    alert($("#duedate").val());
    //        //      alert($("#alertdate").val());
    //        //var ds = new Date(row.alertdate);
    //        //var fday = ds.getUTCDate() + 1;
    //        //var fmonth = ds.getUTCMonth();
    //        //var fyear = ds.getUTCFullYear();
    //        //alert( fday)
    //        //$("#alertdate").jqxDateTimeInput('setDate', new Date(fyear, fmonth, fday));

    //        //const todays = new Date(row.alertdate);
    //        //const yyyyy = todays.getFullYear();
    //        //let mmm = todays.getMonth() + 1; // Months start at 0!
    //        //let ddd = todays.getDate();

    //        //if (ddd < 10) ddd = '0' + ddd;
    //        //if (mmm < 10) mmm = '0' + mmm;

    //        //const formattedTodayss = ddd + '/' + mmm + '/' + yyyyy;

    //        //  $("#alertdate").jqxDateTimeInput('setDate', new Date(yyyyy, mmm, ddd));



    //        //const d = new Date(row.caldate);
    //        //const yyyy = d.getFullYear();
    //        //let m = d.getMonth() + 1; // Months start at 0!
    //        //let dd = d.getDate();

    //        //if (dd < 10) dd = '0' + dd;
    //        //if (m < 10) m = '0' + m;

    //        ////const formattedTodays = dd + '/' + m + '/' + yyyy;
    //        //$("#caldate").jqxDateTimeInput('setDate', new Date(yyyy, m, dd));


    //        //      const date = new Date(row.duedate);
    //        //      const year = date.getFullYear();
    //        //      let mmmm = date.getMonth() + 1; // Months start at 0!
    //        //      let ddate = date.getDate();

    //        //      if (ddate < 10) dd = '0' + dd;
    //        //      if (mmmm < 10) m = '0' + mmmm;

    //        ////      const formattedTodays = ddate + '/' + mmmm + '/' + yyyy;

    //        //      $("#duedate").jqxDateTimeInput('setDate', new Date(year, mmmm, ddate));





    //    }
    //    //}
    //}

    ///////////////////////



    //function Uploadfunction() {
    //    // alert("test")
    //    var name = $('#name').val();
    //    var files = $('#fileUpload').prop("files");
    //    formData = new FormData();
    //    formData.append("postedFile", files[0]);
    //    formData.append("name", name);

    //    /*formData.append("model", pannelmodelh);*/
    //    jQuery.ajax({
    //        type: 'POST',
    //        // url: '/Production/getbomGrid', 
    //        url: '/Reports/documents',
    //        data: formData,
    //        cache: false,
    //        contentType: false,
    //        processData: false,
    //        beforeSend: function (xhr) {
    //            xhr.setRequestHeader("XSRF-TOKEN",
    //                $('input:hidden[name="__RequestVerificationToken"]').val());
    //        },
    //        success: function (data) {
    //            var test = data;
    //            window.location = "/Reprots/Createcalibration"

    //        },
    //    });
    //}


    //function popgridup() {
    //    var source = {
    //        datatype: "xml",
    //        datafields: [

    //            { name: 'id', type: 'number' },
    //            // { name: 'modelno', type: 'string' },
    //            { name: 'imgpath', type: 'string' },
    //            { name: 'nameeq', type: 'string' },


    //        ],


    //        async: false,
    //        record: 'offerimgdet',
    //        url: '/Reports/getofferimgdet',
    //        //data: {
    //        //    featureClass1: JSON.stringify(ItemCode),

    //        //    style: "full",
    //        //    maxRows: 50
    //        //},
    //        //formatdata: function (data) {
    //        //    return {
    //        //        ItemCode: data.featureClass1,



    //        //    }\
    //        //},

    //    };
    //    var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });


    //    var imagerenderer2 = function (row, datafield, value) {
    //        return '<img style="margin-left: 0.01px;" height="30" width="30" src="/lib/Support/images/downlogo.png"/>';
    //    }
    //    var imagerenderer1 = function (row, datafield, value) {
    //        return '<img style="margin-left: 0.01px;" height="19" width="29" src="/lib/Support/images/delete.jpg?versopm=1.01"/>';
    //    }



    //    $('#offeruploadgrid').jqxGrid(

    //        {

    //            width: '95%',
    //            height: 400,
    //            source: dataAdapter,
    //            pageable: true,
    //            columnsResize: true,
    //            sortable: true,
    //            columnsHeight: 30,
    //            filterable: true,
    //            showfilterrow: true,
    //            editable: true,
    //            autoshowfiltericon: true,
    //            enabletooltips: true,
    //            selectionmode: 'singlecell',
    //            columns: [


    //                { datafield: 'id', text: 'ID', width: 50, cellsalign: 'left', editable: false, hidden: false },
    //                { datafield: 'nameeq', text: 'Name', width: 200, cellsalign: 'left', editable: true, hidden: false },
    //                { datafield: 'imgpath', text: 'Path', width: 500, cellsalign: 'left', editable: true, hidden: false },
    //            ]

    //        }
    //    );

    //}
    ////  popgridup();
    //if (document.getElementById("calid").innerHTML != "") {
    //    popCustAuto();
    //}

});

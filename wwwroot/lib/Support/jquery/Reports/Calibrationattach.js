
$(document).ready(function () {


    var ttheme = "";
    var tdate = "";
    $("#Upload").jqxButton({ width: 220, height: 45 });

    $("#Upload").on('click', function () {
        Uploadfunction();
    });
    //calid,calname
function Uploadfunction() {
    var calnameElem = document.getElementById("calname");
    var documentNumber = calnameElem ? (calnameElem.textContent || calnameElem.innerText || calnameElem.innerHTML) : "";
    documentNumber = documentNumber ? documentNumber.trim() : "";

    var calidElem = document.getElementById("calid");
    var calid = calidElem ? (calidElem.textContent || calidElem.innerText || calidElem.innerHTML) : "";
    calid = calid ? calid.trim() : "";

    var files = $('#fileUpload').prop("files");
    console.log("Upload debug -> documentNumber:", documentNumber, " refid:", calid, " files:", files && files.length);

    if (!files || files.length === 0) {
        alert("Please select a file to upload.");
        return;
    }

    var formData = new FormData();
    formData.append("postedFile", files[0]);
    formData.append("documentNumber", documentNumber);   // keep server param as "name"
    formData.append("refid", calid);

    // send
    $.ajax({
        type: 'POST',
        url: '/Reports/documents',
        data: formData,
        cache: false,
        contentType: false,
        processData: false,
        beforeSend: function (xhr) {
            xhr.setRequestHeader("XSRF-TOKEN", $('input:hidden[name="__RequestVerificationToken"]').val());
        },
        success: function (data) {
            console.log("Upload response:", data);
            if (data && data.success) {
                alert("File Uploaded Successfully!");
                popgridup();
            } else {
                alert("Upload returned: " + (data && data.message ? data.message : JSON.stringify(data)));
            }
        },
        error: function (xhr, status, err) {
            console.error("Upload error", status, err, xhr.responseText);
            alert("Upload failed: " + err);
        }
    });
}




    function popgridup() {
        var source = {
            datatype: "xml",
            datafields: [

                { name: 'id', type: 'number' },
                // { name: 'modelno', type: 'string' },
                { name: 'imgpath', type: 'string' },
                { name: 'nameeq', type: 'string' },
                { name: 'FileNames', type: 'string' },

            ],



            async: false,
            record: 'offerimgdet',
            url: '/Reports/getofferimgdet',
            //data: {
            //    featureClass1: JSON.stringify(ItemCode),

            //    style: "full",
            //    maxRows: 50
            //},
            //formatdata: function (data) {
            //    return {
            //        ItemCode: data.featureClass1,



            //    }\
            //},

        };
        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });


        var imagerenderer2 = function (row, datafield, value) {
            return '<img style="margin-left: 0.01px;" height="30" width="30" src="/lib/Support/images/downlogo.png"/>';
        }
        var imagerenderer1 = function (row, datafield, value) {
            return '<img style="margin-left: 0.01px;" height="19" width="29" src="/lib/Support/images/delete.svg?versopm=1.01"/>';
        }



        $('#offeruploadgrid').jqxGrid(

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

    $('#offeruploadgrid').on('cellclick', function (event) {


        if (event.args.datafield == "FileNames") {

            //  alert(10)
            var dfatt1path = $('#offeruploadgrid').jqxGrid('getcellvalue', event.args.rowindex, 'imgpath');
            var dfatt1name = $('#offeruploadgrid').jqxGrid('getcellvalue', event.args.rowindex, 'nameeq');
            //  alert(dfatt1path)

            // alert(dfatt1name)
            if (dfatt1name === undefined || dfatt1path === undefined) {

                //document.getElementById("urlclick").innerHTML = "";
            }
            else {

                document.getElementById("urlclick").innerHTML = "Download <a id='tclick' href='../" + dfatt1path + "' target='_blank'><span style='font-size:14px;font-weight:bold;'>" + dfatt1name + "</span></a>";
                //document.getElementById("dwfilenameh").value = dfatt1name;
                document.getElementById("tclick").click();

                //   alert(document.getElementById("urlclick").innerHTML)

            }


        };
        if (event.args.datafield == "Delete") {

            //  alert(10)
            var dfatt1path = $('#offeruploadgrid').jqxGrid('getcellvalue', event.args.rowindex, 'id');
            //var dfatt1name = $('#offeruploadgrid').jqxGrid('getcellvalue', event.args.rowindex, 'nameeq');
            //  alert(dfatt1path)
            var result = "";
            result = "Update uploadoffer set valstatus = 'N' where id='" + dfatt1path + "' and refid = '" + document.getElementById("calid").innerHTML + "';";
            // alert(dfatt1name)
            $.ajax(
                {
                    type: "POST", //HTTP POST Method  
                    url: '/Common/GetExec', // Controller/View
                    data: {
                        Name: result,
                    },
                    success: function (data) {
                        alert("Record Deleted!!!!!")

                        popgridup();





                    },

                });


        };


    });



});

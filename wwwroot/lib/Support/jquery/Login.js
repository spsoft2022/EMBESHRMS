$(document).ready(function () {

    var empidh = "";
    var authh = "";
    var prname = $('#station').val();
    var stcount = "";

    if (prname == "" || prname === undefined) { prname="a" }

    $('#empid').on('change', function (event) {
        var value = $('#empid').val();
        empidh = value;
    });

    $('#auth').on('change', function (event) {
        var value = $('#auth').val();
        authh = value;
    });

    $('#auth').on('keypress',
        function (e) {
            if (e.keyCode == 13) {
                authh = $('#auth').val();


                { document.getElementById("login").click(); }
            }
        }
    );

  

    $("#login").on('click', function () {




        if (empidh == "" || empidh === undefined) {
            document.getElementById("msg").innerHTML = "Employee ID Missing";
            document.getElementById("msg").style.color = "Red";
        }
        else {
            if (authh == "" || authh === undefined) {
                document.getElementById("msg").innerHTML = "Password Missing";
                document.getElementById("msg").style.color = "Red";
            }
            else {

                //getstationdis(empidh)
                // alert(prname)

                if (prname == "a") {

                    //  alert(vshowstation)
                    if (vshowstation == "Y") { station(empidh); }
                    else {

                        $.ajax(
                            {
                                type: "GET", //HTTP POST Method  
                                url: '/Login/allogin', // Controller/View
                                data: {
                                    username: empidh, auth: authh, station: prname
                                },
                                success: function (result) {




                                    if (chpwh == "N") { window.location = "/Login/changeauth"; }
                                    else { window.location = "/Home/Index"; }




                                },
                                error: function (ts) { document.getElementById("msg").innerHTML = "Invalid Credentials" }

                            });
                    }
                }

                else {
                    {
                        $.ajax(
                            {
                                type: "GET", //HTTP POST Method  
                                url: '/Login/allogin', // Controller/View
                                data: {
                                    username: empidh, auth: authh, station: prname
                                },
                                success: function (result) {
                                    if (chpwh == "N") { window.location = "/Login/changeauth"; }
                                    else { window.location = "/Home/Index1"; }
                                },
                                error: function (ts) { document.getElementById("msg").innerHTML = "Invalid Credentials" }

                            });
                    }

                }
            }
        }

    });

    function station(empid) {

        var source = {
            datatype: "xml",
            datafields: [


                { name: 'displaymember', type: 'string' },
                { name: 'valmember', type: 'string' },


            ],
            async: false,
            record: 'drtype',
            url: '/Masters/Getstationuser',
            data: {
                featureClass1: JSON.stringify(empid),
                style: "full",
                maxRows: 50
            }, formatdata: function (data) {
                return {
                    empid: data.featureClass1,

                }
            },
        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        dataAdapter.dataBind();

        var records = dataAdapter.records;

       
       // alert(records.length)
       
        if (records.length == 1) {

            for (var i = 0; i < records.length; i++) {
                var row = records[i];
                stcount = 1;
                prname = row.displaymember;

            };



            $.ajax(
                {
                    type: "GET", //HTTP POST Method  
                    url: '/Login/allogin', // Controller/View
                    data: {
                        username: empidh, auth: authh, station: prname
                    },
                    success: function (result) {

         //               alert(empid)


                        if (chpwh == "N") { window.location = "/Login/changeauth"; }
                        else { window.location = "/Operation/ScanPPID"; }




                    },
                    error: function (ts) { document.getElementById("msg").innerHTML = "Invalid Credentials" }

                });
        }
        else {
            $("#station").jqxDropDownList({
                source: dataAdapter, displayMember: "displaymember", valueMember: "displaymember", width: 250, height: 25, checkboxes: false, filterable: true
            });
 }


    }


    var vshowstation;
    var chpwh;
    function getstationdis(empid) {

        var source = {
            datatype: "xml",
            datafields: [

                //  { name: 'category', type: 'string' },
                { name: 'distat', type: 'string' },
                { name: 'chpw', type: 'string' },

            ],
            async: false,
            record: 'showstation',
            url: '/Login/getdista',
            data: {
                featureClass1: JSON.stringify(empid),
                style: "full",
                maxRows: 50
            }, formatdata: function (data) {
                return {
                    empid: data.featureClass1,

                }
            },

        };



        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });
        dataAdapter.dataBind();

        var records = dataAdapter.records;


        for (var i = 0; i < records.length; i++) {
            var row = records[i];

            vshowstation = row.distat;
            chpwh = row.chpw;

         
        };
    }



});
$(document).ready(function () {

    var ttheme = "";
    var ttheme1 = "darkblue";
    var empidh = "";
    var nameh = "";
    var emailh = "";
    var roleh = "";
    var departmenth = "";
    var disstah = "";
    var pswh = "";
    var cpswh = "";
    var stationh = "";
    var prname = "";

    function usergrid() {
        var source = {
            datatype: "xml",
            datafields: [

                { name: 'Slno', type: 'int' },

                { name: 'UserName', type: 'string' },
                { name: 'Useremail', type: 'string' },
                { name: 'EmpId', type: 'string' },
                { name: 'Role', type: 'string' },
                { name: 'RoleID', type: 'float' },
                { name: 'stations', type: 'string' },
                { name: 'Department', type: 'string' },
                { name: 'status', type: 'string' },
            ],


            async: false,
            record: 'UserManagementModel',
            url: '/Masters/getusers',

        };
        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        var imagerenderer2 = function (row, datafield, value) {
            return '<img style="margin-left: 0.01px;" height="19" width="29" src="/lib/Support/images/edit.svg"/>';
        }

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

                    { datafield: 'edit', text: 'Edit', width: 45, editable: false, cellsalign: 'left', columntype: 'button', cellsrenderer: imagerenderer2 },

                    { datafield: 'Slno', text: 'Sl  no', width: 50, cellsalign: 'left', editable: false, hidden: true },
                    { datafield: 'UserName', text: 'User Name', width: 200, cellsalign: 'left', editable: true, hidden: false },
                    { datafield: 'Useremail', text: 'User Email', width: 300, cellsalign: 'left', editable: false },
                    { datafield: 'EmpId', text: 'EmpId', width: 220, cellsalign: 'left', editable: false },
                    { datafield: 'Role', text: 'Role', width: 300, cellsalign: 'left', editable: false },
                    { datafield: 'Department', text: 'Department', width: 300, cellsalign: 'left', editable: false },
                    { datafield: 'status', text: 'Status', width: 200, cellsalign: 'left', editable: false },


                ]

            }
        );


    }


    usergrid();

    //$("#usersgrid").jqxGrid('autoresizecolumns')

    $("#useredit").jqxWindow({
        maxWidth: '68%', width: '65%', height: 500, resizable: true, isModal: true, autoOpen: false, cancelButton: $("#Cancel"), modalOpacity: 0.6, theme: ttheme
    });



    $('#usersgrid').on('cellclick', function (event) {


        if (event.args.datafield == "edit") {

            nameh = $('#usersgrid').jqxGrid('getcellvalue', event.args.rowindex, "UserName");
            empidh = $('#usersgrid').jqxGrid('getcellvalue', event.args.rowindex, "EmpId");
            emailh = $('#usersgrid').jqxGrid('getcellvalue', event.args.rowindex, "Useremail");
            roleh = $('#usersgrid').jqxGrid('getcellvalue', event.args.rowindex, "RoleID");
            departmenth = $('#usersgrid').jqxGrid('getcellvalue', event.args.rowindex, "Department");
            Custumerh = $('#usersgrid').jqxGrid('getcellvalue', event.args.rowindex, "Customer");
            prname = $('#usersgrid').jqxGrid('getcellvalue', event.args.rowindex, "stations");
            $('#Name').jqxInput('val', nameh)
            $("#EmpID").jqxInput('val', empidh);
            $("#EMailAddress").jqxInput('val', emailh);



            $("#Role").jqxDropDownList('selectItem', roleh);
            $("#department").jqxDropDownList('selectItem', departmenth);

            popgridbtcol1();
            listcheck(empidh);


            var listvalarray = prname.split(',');


            for (var i = 0; i < listvalarray.length; i++) {
                var item = $("#station").jqxListBox('getItemByValue', listvalarray[i]);
                $("#station").jqxListBox('checkItem', item);

            }

            $("#useredit").jqxWindow('open');


        }

    });


    $("#Name").jqxInput({ height: 25, width: '95%', disabled: false });


    $("#EmpID").jqxInput({ height: 25, width: '95%', disabled: true });


    $("#EMailAddress").jqxInput({ height: 25, width: '95%', disabled: true });


    function role() {

        var source = {
            datatype: "xml",
            datafields: [

                //  { name: 'category', type: 'string' },
                { name: 'Slno', type: 'string' },
                { name: 'RoleName', type: 'string' },



            ],
            async: false,
            record: 'RoleModel',
            url: '/Common/GetRole',

        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        $("#Role").jqxDropDownList({
            source: dataAdapter, displayMember: "RoleName", valueMember: "Slno", width: '95%', height: 25, theme: ttheme1, checkboxes: false, filterable: true
        });
    }





    $('#Role').on('select', function (event) {
        var args = event.args;

        var index = args.index;
        var item = args.item;
        roleh = item.value;


    });

    function Departments() {

        var source = {
            datatype: "xml",
            datafields: [

                //  { name: 'category', type: 'string' },
                { name: 'Slno', type: 'string' },
                { name: 'Department', type: 'string' },



            ],
            async: false,
            record: 'DepartmentModel',
            url: '/Common/GetDepartment',

        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        $("#department").jqxDropDownList({
            source: dataAdapter, displayMember: "Department", valueMember: "Department", width: '95%', height: 25, theme: ttheme1, filterable: true
        });
    }

    Departments();

    $('#department').on('select', function (event) {
        var args = event.args;

        var index = args.index;
        var item = args.item;
        departmenth = item.value;


    });




    $("#psw").jqxPasswordInput({ height: 25, width: '95%', showStrength: true, showStrengthPosition: "right" });
    $('#psw').on('change', function (event) {
        var value = $('#psw').val();
        pswh = value;
    });

    $("#cpsw").jqxPasswordInput({ height: 25, width: '95%' });
    $('#cpsw').on('change', function (event) {
        var value = $('#cpsw').val();
        cpswh = value;
    });

    $("#form").jqxValidator({
        rules: [

            { input: "#cpsw", message: "Password is required!", action: 'keyup, blur', rule: 'required' },
            { input: "#psw", message: "Password is required!", action: 'keyup, blur', rule: 'required' },
            {
                input: "#cpsw", message: "Passwords should match!", action: 'keyup, blur', rule: function (input, commit) {
                    var firstPassword = $("#psw").jqxPasswordInput('val');
                    var secondPassword = $("#cpsw").jqxPasswordInput('val');
                    return firstPassword == secondPassword;
                }
            }

        ]
    });
    role();


    $("#save").jqxButton({ width: 150, height: 29, theme: ttheme1 });
    $("#inactive").jqxButton({ width: 150, height: 29, theme: ttheme1 });
    $("#active").jqxButton({ width: 150, height: 29, theme: ttheme1 });
    $("#cancel").jqxButton({ width: 150, height: 29, theme: ttheme1 });

    $("#updpsw").jqxButton({ width: '100%', height: 29, theme: ttheme1 });

    $("#updpsw").click(function () {
        $('#form').jqxValidator('validate');
    });

    $("#inactive").click(function () {
        var finresult = "Update usercr set status = 0  where empid = '" + empidh + "'  and  status = 1";


        $.ajax(
            {
                type: "POST", //HTTP POST Method  
                url: '/Common/GetExec', // Controller/View
                data: {
                    Name: finresult
                },
                success: function (data) {

                    document.getElementById("updacc").click();
                    document.getElementById("talert").innerHTML = "User inactivated succesfully"

                    $("#popalert").jqxWindow('open');

                    setTimeout(function () {
                        document.getElementById("popalertok").click()
                    }, 1500);

                    usergrid()
                    $("#prodgrid").jqxGrid('autoresizecolumns')
                    $("#useredit").jqxWindow('close');

                },

            });
    });


    $("#active").click(function () {
        var finresult = "Update usercr set status = 1  where empid = '" + empidh + "' and  status = 0";


        $.ajax(
            {
                type: "POST", //HTTP POST Method  
                url: '/Common/GetExec', // Controller/View
                data: {
                    Name: finresult
                },
                success: function (data) {

                    document.getElementById("updacc").click();
                    document.getElementById("talert").innerHTML = "User activated succesfully"

                    $("#popalert").jqxWindow('open');

                    setTimeout(function () {
                        document.getElementById("popalertok").click()
                    }, 1500);

                    usergrid()
                    $("#prodgrid").jqxGrid('autoresizecolumns')

                    $("#useredit").jqxWindow('close');
                    //     return data;

                },

            });
    });

    $("#save").click(function () {

        var ename = $('#Name').val();

        // ✅ 1. Get selected menu headers
        var selectedMenus = [];
        $('.menu-header:checked').each(function () {
            selectedMenus.push($(this).val());
        });

        var selectedMenuString = selectedMenus.join(',');

        // ✅ 2. Compose exec string
        var finresult = "Exec SPEditUser '" + ename + "','" + roleh + "','" + empidh + "','" + departmenth + "','" + selectedMenuString + "'";

        // ✅ 3. AJAX call to save
        $.ajax({
            type: "POST",
            url: '/Common/GetExec',
            data: {
                Name: finresult
            },
            success: function (data) {
                document.getElementById("updacc").click();
                document.getElementById("talert").innerHTML = "User updated successfully";

                $("#popalert").jqxWindow('open');
                setTimeout(function () {
                    document.getElementById("popalertok").click()
                }, 1500);

                usergrid();
                $("#usersgrid").jqxGrid('autoresizecolumns');
            }
        });

        $("#useredit").jqxWindow('close');
    });



    $("#cancel").click(function () {
        window.location = "/Masters/Users";
    });



    function station() {

        var source = {
            datatype: "xml",
            datafields: [


                { name: 'displaymember', type: 'string' },
                { name: 'valmember', type: 'string' },


            ],
            async: false,
            record: 'drtype',
            url: '/Master/GetStation',

        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        $("#station").jqxListBox({
            source: dataAdapter, displayMember: "displaymember", valueMember: "displaymember", height: 200, theme: ttheme1, checkboxes: true, filterable: true
        });
    }


    $('#form').on('validationSuccess', function (event) {



        var finresult = "Exec speduserauth '" + pswh + "','" + empidh + "','" + cpswh + "'";


        $.ajax(
            {
                type: "POST", //HTTP POST Method  
                url: '/Common/GetExec', // Controller/View
                data: {
                    Name: finresult
                },
                success: function (data) {

                    document.getElementById("talert").innerHTML = "User updated succesfully"

                    $("#popalert").jqxWindow('open');

                    setTimeout(function () {
                        document.getElementById("popalertok").click()
                    }, 1500);
                    popgridbtcol1()
                    $("#usersgrid").jqxGrid('autoresizecolumns')
                    $("#useredit").jqxWindow('close');

                    //     return data;

                },

            });

    });

    var selmenu = "";

    function dropdownvallistassign() {



        $("#station").on('select', function (event) {
            var items = $("#station").jqxListBox('getCheckedItems');
            var checkedItems = "";
            $.each(items, function (index) {
                checkedItems += this.label + ",";
            })
            prname = checkedItems;
        });



    }
    dropdownvallistassign()
    function listcheck(empid) {
        var source = {
            datatype: "xml",
            datafields: [
                { name: 'id', type: 'float' },
                { name: 'menuheader', type: 'string' }
            ],
            async: false,
            record: 'getmenu',
            url: '/Masters/getusermenu',
            data: {
                featureClass1: JSON.stringify(empid),
                style: "full",
                maxRows: 50
            },
            formatdata: function (data) {
                return {
                    empid: data.featureClass1
                }
            },
        };

        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });
        dataAdapter.dataBind();

        var records = dataAdapter.records;
        console.log("Menus fetched for user:", records);


        if (records.length > 0) {
            for (var i = 0; i < records.length; i++) {
                var row = records[i];
                //var existingItem = $("#MenuAcc").jqxTreeGrid('getRow', row.id);
                //if (existingItem) {
                $("#MenuAcc").jqxTreeGrid('checkRow', row.id);
                //} else {
                //    console.warn("Menu ID not found in TreeGrid:", row.id);
                //}
            }
        }

        else {
            popgridbtcol1();
        }
    }






    $("#updacc").jqxButton({ width: '100%', height: 29, theme: ttheme1 });



    $("#updacc").click(function () {
        var str = "";
        var checkedRows = $("#MenuAcc").jqxTreeGrid('getCheckedRows');

        for (var i = 0; i < checkedRows.length; i++) {
            var rowData = checkedRows[i];




            str += rowData.menuheader + ",";


        }
        if (str != "") {
            var finresult = "Exec sp_updmenu '" + str + "','" + empidh + "'";


            $.ajax(
                {
                    type: "POST", //HTTP POST Method  
                    url: '/Common/GetExec', // Controller/View
                    data: {
                        Name: finresult
                    },
                    success: function (data) {

                    },

                });
        }
    });

    $("#popalert").jqxWindow({
        maxWidth: 300, width: 250, height: 100, maxHeight: 200, resizable: false, isModal: true, autoOpen: false, cancelButton: $("#popalertcan"), modalOpacity: 0.6, theme: ttheme
    });

    $("#popalertok").jqxButton({ width: 100, height: 29, theme: ttheme });

    $('#popalertok').on('click', function () {



        $("#popalert").jqxWindow('close');




    });

    $("#popalertn").jqxWindow({
        maxWidth: 300, width: 250, height: 100, maxHeight: 200, resizable: false, isModal: true, autoOpen: false, cancelButton: $("#popalertcan"), modalOpacity: 0.01, theme: ttheme
    });


    $("#popalertokn").jqxButton({ width: 100, height: 29, theme: ttheme });

    $('#popalertokn').on('click', function () {

        $("#popalertn").jqxWindow('close');
    });


    function popgridbtcol1() {

        var source = {
            datatype: "xml",
            datafields: [

                { name: 'id', type: 'float' },
                { name: 'menuheader', type: 'string' },
                { name: 'parentid', type: 'float' },

            ],
            async: false,
            record: 'getmenu',
            url: '/Common/GetMenuAcc',

            hierarchy:
            {
                keyDataField: { name: 'id' },
                parentDataField: { name: 'parentid' }
            },
            id: 'id',

        };


        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });

        var imagerenderer2 = function (row, datafield, value, rowData) {

            if (rowData.FileName != "") {
                return '<img style="margin-left: 0.01px;" height="30" width="30" src="/lib/Support/images/downlogo.png"/>';
            } else { return ""; }
        }



        $('#MenuAcc').jqxTreeGrid(
            {
                width: '28vw',
                theme: ttheme,
                height: 300,
                source: dataAdapter,
                pageable: false,
                columnsResize: true,
                checkboxes: true,
                hierarchicalCheckboxes: true,
                sortable: true,
                filterable: true,
                filterMode: 'advanced',
                selectionMode: "singleRow",
                //selectionmode: 'singlecell',
                editable: true,

                columns: [


                    //   { datafield: 'ItemCode', text: 'Code', width: 250, cellsalign: 'left', editable: false },
                    { datafield: 'id', text: 'ID', cellsalign: 'left', editable: false, hidden: true },
                    { datafield: 'menuheader', text: 'menuheader', cellsalign: 'left', editable: false, hidden: false },
                    { datafield: 'parentid', text: 'parentid', cellsalign: 'left', editable: false, hidden: true },

                ]
            });
    }
    popgridbtcol1();









});




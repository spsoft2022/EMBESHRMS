$(document).ready(function () {



    var ttheme1 = "darkblue";
    var empidh = "";
    var nameh = "";
    var emailh = "";
    var roleh = "";
    var departmenth = "";
    var pswh = "";
    var cpswh = "";


    $("#empid").jqxInput({ height: 25, width: '95%' });
    $('#empid').on('change', function (event) {
        var value = $('#empid').val();
        empidh = value;
    });

    $("#name").jqxInput({ height: 25, width: '95%' });
    $('#name').on('change', function (event) {
        var value = $('#name').val();
        nameh = value;
    });

    $("#email").jqxInput({ height: 25, width: '95%' });
    $('#email').on('change', function (event) {
        var value = $('#email').val();
        emailh = value;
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

    $("#save").jqxButton({ width: '100%', height: 29, theme: ttheme1 });
    $("#cancel").jqxButton({ width: '100%', height: 29, theme: ttheme1 });


    $("#cancel").click(function () {
        window.location = "/Masters/Users";
    });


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

        $("#role").jqxDropDownList({
            source: dataAdapter, displayMember: "RoleName", valueMember: "Slno", width: '95%', height: 25, theme: ttheme1, placeHolder: "Select Role", checkboxes: false, filterable: true
        });
    }

    role();




    $('#role').on('select', function (event) {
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
            source: dataAdapter, displayMember: "Department", valueMember: "Department", width: '95%', height: 25, theme: ttheme1, placeHolder: "Select Department", filterable: true
        });
    }

    Departments();

    $('#department').on('select', function (event) {
        var args = event.args;

        var index = args.index;
        var item = args.item;
        departmenth = item.value;


    });


    $("#form").jqxValidator({
        rules: [
            {
                input: "#name", message: "Name is required!", action: 'keyup, blur', rule: function (input, commit) {
                    return input.val() != "";
                }
            },
            {
                input: "#email", message: "Invalid Email", action: 'keyup, blur', rule: 'email'
            },
            //{
            //    input: "#email", message: "Email required!", action: 'keyup, blur', rule: 'required'
            //},
            { input: "#empid", message: "Username is required!", action: 'keyup, blur', rule: 'required' },
            { input: "#cpsw", message: "Password is required!", action: 'keyup, blur', rule: 'required' },
            { input: "#psw", message: "Password is required!", action: 'keyup, blur', rule: 'required' },
            {
                input: "#cpsw", message: "Passwords should match!", action: 'keyup, blur', rule: function (input, commit) {
                    var firstPassword = $("#psw").jqxPasswordInput('val');
                    var secondPassword = $("#cpsw").jqxPasswordInput('val');
                    return firstPassword == secondPassword;
                }
            },
            {
                input: "#role",
                message: "Role is required!",
                action: 'change, blur',
                rule: function (input, commit) {
                    // Assuming you are using jqxDropDownList
                    var value = $("#role").jqxDropDownList('val');
                    return value !== "" && value !== null;
                }
            },
            {
                input: "#department",
                message: "Department is required!",
                action: 'change, blur',
                rule: function (input, commit) {
                    // Assuming you are using jqxDropDownList
                    var value = $("#department").jqxDropDownList('val');
                    return value !== "" && value !== null;
                }
            }


        ]
    });


    $("#save").click(function () {
        $('#form').jqxValidator('validate');
    });
    // Update the jqxExpander's content if the validation is successful.
    $('#form').on('validationSuccess', function (event) {



        var finresult = "Exec SPSaveUser2 '" + nameh + "','" + emailh + "','" + pswh + "','" + roleh + "','" + empidh + "','" + cpswh + "','" + departmenth + "'";

        $.ajax({
            type: "POST", // HTTP POST Method  
            url: '/Common/GetExec', // Controller/View
            data: {
                Name: finresult
            },
            dataType: 'text',  // Expecting a plain text response
            success: function (data) {
                // Show the success message or error message returned from the stored procedure

                var successMessage = $(data).find('Success').text();

                // Show the success message or error message returned from the stored procedure
                if (successMessage === 'Success') {
                    // Success toast
                    toastr.success('User saved successful!', 'Success');
                    setTimeout(function () {
                        window.location = "/Masters/Users";
                    }, 1000);
                } else {
                    toastr.error(successMessage, 'error');
                }
            }
        });


    });
});
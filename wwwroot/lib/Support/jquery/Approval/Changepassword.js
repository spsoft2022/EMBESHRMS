$(document).ready(function () {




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
});
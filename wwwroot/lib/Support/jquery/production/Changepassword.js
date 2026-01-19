$(document).ready(function () {


    var ttheme = "";


    $("#old, #new, #confirm ").jqxInput({ theme: ttheme, height: 30, width: "100%" });
    $("#save").jqxButton({ width: 100, height: 30, theme: ttheme });

        $("#save").on("click", function () {

            var oldP = $("#old").val();
            var newP = $("#new").val();
            var conP = $("#confirm").val();
            var username = $("#username").text().trim(); 

            if (oldP === "" || newP === "" || conP === "") {
                toastr.error("All fields are required.", "Error");
                return;
            }

            if (newP !== conP) {
                toastr.error("New password and Confirm password do not match.", "Error");
                return;
            }


            var finresult = "EXEC UpdateUserPassword '" + username + "','" + oldP + "','" + newP + "','" + conP + "'";

            console.log(finresult);

            $.ajax({
                type: "POST",
                url: '/Common/TestExec',
                data: { Name: finresult },
                dataType: 'text',
                success: function (data) {

                    const message = $(data).find("Message").text() || data;
                    const cleanMsg = $.trim(message);

                    if (cleanMsg === "Password updated successfully") {
                        toastr.success(cleanMsg, "Success");

                        setTimeout(function () {
                            window.location.reload();
                        }, 1500);
                    } else {
                        toastr.error(cleanMsg, "Error");
                    }
                },
                error: function () {
                    toastr.error("Something went wrong.", "Error");
                }


            });

        });




});
$(document).ready(function () {

   

    $('#emp_id').on('keydown', function (e) {
        // Trigger only on Enter or Tab key
        if (e.key === 'Enter' || e.key === 'Tab') {
            e.preventDefault();

            var empId = $(this).val().trim();

            if (empId === "") {
                alert("Please enter an Employee ID.");
                return;
            }

            $.ajax({
                url: '/production/GetEmployeeSalaryById', // Adjust based on your controller route
                type: 'GET',
                data: { empId: empId },
                success: function (data) {

                    console.log("Data fetched from backend:", data);
                    if (data) {
                        // Example mapping from DB to HTML spans
                        $('#emp_name').text(data.emp_Name);
                        $('#designation').text(data.designation);
                        $('#department').text(data.department);
                        $('#present').text(data.present);
                        $('#woff').text(data.w_Off);
                        $('#holiday').text(data.holidays);
                        $('#leaves').text(data.leaves);
                        $('#absent').text(data.absents);
                        $('#paid_days').text(data.paid_Days);
                        $('#basic_act').text(data.basic);
                        $('#hra_act').text(data.hra);
                        $('#con_act').text(data.conv);
                        $('#ea_act').text(data.cea);
                        $('#med_act').text(data.med_Allw);
                        $('#other_act').text(data.other_Allw);
                        $('#others_act').text(data.paid_Others);

                        $('#basic_earn').text(data.paid_Basic);
                        $('#hra_earn').text(data.paid_HRA);
                        $('#con_earn').text(data.paid_Conv);
                        $('#ea_earn').text(data.paid_CEA);
                        $('#med_earn').text(data.paid_Med_Allw);
                        $('#other_earn').text(data.paid_Other_Allw);
                        $('#others_earn').text(data.paid_Others);

                        $('#pf_amt').text(data.pf);
                        $('#esi_amt').text(data.esi);
                        $('#pt_amt').text(data.pt);
                        $('#adv_amt').text(data.adv);
                        $('#tds_amt').text(data.tds);
                        $('#canteen_amt').text(data.cant);
                        $('#others_ded').text(data.deducted_Others);

                        $('#gross_amt').text(data.gross_Salary);
                        $('#total_ded').text(data.total_Deduction);
                        $('#net_amt').text(data.neT_PAY);

                        // Optional: add amount in words if needed
                        // $('#amt_words').text(convertToWords(data.net_Pay));
                    } else {
                        toastr.error("No data found for Employee ID " + empId);
                    }
                },
                error: function () {
                    toastr.error("Error retrieving data.");
                }
            });
        }
    });



        const content = document.getElementById("content");
        const printBtn = document.getElementById("print");

        printBtn.addEventListener("click", function () {

            if (!content) {
                alert("Payslip content not found!");
                return;
            }

            // Replace input fields with span before printing
            content.querySelectorAll("input").forEach(input => {
                const span = document.createElement("span");
                span.textContent = input.value || '';
                input.replaceWith(span);
            });

            // Small delay ensures DOM updates reflect in rendering
            setTimeout(() => {
                html2pdf()
                    .from(content)
                    .set({
                        margin: 0.5,
                        filename: 'Payslip.pdf',
                        image: { type: 'jpeg', quality: 0.98 },
                        html2canvas: {
                            scale: 2,
                            scrollY: 0,
                            windowWidth: document.documentElement.scrollWidth
                        },
                        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
                    })
                    .outputPdf('bloburl')
                    .then(function (pdfUrl) {
                        console.log("✅ PDF generated successfully");
                        window.open(pdfUrl, '_blank');
                    });
            }, 100); // Short delay to allow input-to-span replacement
        });
   



});
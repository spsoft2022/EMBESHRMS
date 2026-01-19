
using System.Data;
using System.Dynamic;
using System.Net;
using System.Net.Mail;
using EmbdHRMS.Data;
using EmbdHRMS.Helpers;
using EmbdHRMS.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
namespace Inventory.Controllers
{
    public class productionController : Controller
    {
        private readonly IConfiguration configuration;

        private EmbdHRMSContext Context;
        private object _configuration;

        public productionController(EmbdHRMSContext dbContext, IConfiguration _configuration)
        {
            Context = dbContext;
            configuration = _configuration;
        }

        public IActionResult Index()
        {
            return View();
        }


        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetApprovel1(string empId)
        {
            var parameter = new SqlParameter("@empId", empId);
            var menudet = Context.OnDutyDetails
                .FromSqlRaw("EXEC SPGetOndutyl1approve @EmpID = @empId", parameter)
                .ToList();
            return Ok(menudet);
        }

        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetApprovel2(string empId)
        {
            var menudet = Context.OnDutyDetails.FromSqlRaw($"EXEC SPGetOndutyl2approve @EmpID = {{0}}", empId).ToList();
            return Ok(menudet);
        }

        [HttpGet]
        public JsonResult GetApprovegatepass1(string empId)
        {
            var data = Context.GatepassApproval
                .FromSqlRaw("EXEC SPGatepass1approve @EmpID = {0}", empId)
                .ToList();

            return Json(data);
        }


        [HttpGet]
        public JsonResult GetApprovegatepass2(string empId)
        {
            var data = Context.GatepassApproval
                .FromSqlRaw("EXEC SPGatepassl2approve @EmpID = {0}", empId)
                .ToList();

            return Json(data);
        }


        

        [HttpGet]
        [Produces("application/xml")]
        public IActionResult ncsoldscanemail(string remail, string body)
        {
            string tremail = remail.Replace("\"", "");

            var result = Context.valresult.FromSqlInterpolated($"getemailst").ToList();

            using (MailMessage mm = new MailMessage("mes@embedits.com", tremail))
            {

                mm.Subject = "Prduction line stopped !";
                mm.Body = body
                    ;

                mm.IsBodyHtml = true;
                SmtpClient smtp = new SmtpClient();

                smtp.Host = "smtp.gmail.com";
                smtp.Port = 587;
                smtp.EnableSsl = true;
                smtp.UseDefaultCredentials = false;
                // smtp.Credentials = new NetworkCredential("mes@embedits.com", "Sai&reddy2");
                smtp.Credentials = new NetworkCredential("mes@embedits.com", "Amazon@#2025");
                smtp.DeliveryMethod = SmtpDeliveryMethod.Network;
                smtp.Send(mm);



            }

            return Ok(result);

        }



        public IActionResult LeaveRequestReport()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
        


        public IActionResult PaySlip()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
     
        public IActionResult EmpMonthly()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


                
        public IActionResult ChangePassword()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }      


        public IActionResult Absentlist()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult UninformedAbsentees()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
        public IActionResult DashboardSummary()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult LeftEmployees()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

             
        [HttpGet]
        public JsonResult GetEmployeesByShift(DateTime inputDate, string shift)
        {
            var employees = Context.AttendanceResultModel
                .FromSqlInterpolated($"EXEC GetEmployeesShiftATLOG {inputDate}, {shift}")
                .ToList();

            return Json(employees);
        }




        //[HttpGet]
        //public JsonResult GetAttendanceDashboard(DateTime inputDate, int? shift)
        //{
        //    Console.WriteLine(shift);
        //    var detailedData = Context.ShiftCountModel
        //        .FromSqlInterpolated($"EXEC GetEmpCountATLOG {inputDate}, {shift}")
        //        .AsNoTracking()
        //        .ToList();

        //    var summary = detailedData
        //        .Select(x => new ShiftDashboardSummary
        //        {
        //            ShiftName = ShiftHelper.GetShiftName(x.ShiftId),  
        //            TotalEmployees = x.EmployeeCount
        //        })
        //        .ToList();

        //    return Json(summary);
        //}



        public IActionResult Attendance()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
         public IActionResult AttendancebyShift()
         {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
         } 
        
        public IActionResult AttendanceDashboard()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
        
        public IActionResult PunchDetails()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
        
        public IActionResult Empdetails()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
            
        [HttpGet]
        public IActionResult GetParallelData(string FromDate, string ToDate, string Role, string Shift)
        {
            string tFromDate = FromDate.Replace("\"", "");
            string tToDate = ToDate.Replace("\"", "");
            string tRole = Role.Replace("\"", "");
            string tShift = Shift.Replace("\"", "");

            var result = Context.ParallelDataDto.FromSqlInterpolated($"GetAttendnaceDatavijay @FromDate={tFromDate},@ToDate={tToDate},@Role={tRole},@Shift={tShift}").ToList();

            return Ok(result);

        }


        [HttpGet]
        public IActionResult GetShiftData(string FromDate, string Shift)
        {
            string tFromDate = FromDate.Replace("\"", "");

            string tShift = Shift.Replace("\"", "");

            var result = Context.EmployeeShiftData.FromSqlInterpolated($"GetEmployeesByShift071025 @InputDate={tFromDate} , @ShiftType={tShift}").ToList();

            return Ok(result);

        }
        
        [HttpGet]
        public IActionResult GetAbsentData(string FromDate)
        {
            string tFromDate = FromDate.Replace("\"", "");

            var result = Context.Absentlist.FromSqlInterpolated($"GetAbsentEmployees @Date={tFromDate} ").ToList();

            return Ok(result);

        }
        
        [HttpGet]
        public IActionResult GetAttendanceSummaryByDate(string LogDate)
        {
            string tLogDate = LogDate.Replace("\"", "");

            var result = Context.AttendanceSummary.FromSqlInterpolated($"GetAttendanceSummaryByDate  @LogDate={tLogDate}").ToList();

            return Ok(result);

        }      
        

        [HttpGet]
        public IActionResult GetDailyAttendance(string InputDate)
        {
            string tInputDate = InputDate.Replace("\"", "");

            var result = Context.punchdetails.FromSqlInterpolated($"sp_GetDailyAttendanceWithExtraHours  @InputDate={tInputDate}").ToList();

            return Ok(result);

        }

        [HttpGet]
        public IActionResult Getempsalarydata(string FromDate, string ToDate)
        {
            DataTable dt = new DataTable();

            using (var conn = new SqlConnection(Context.Database.GetConnectionString()))
            using (var cmd = new SqlCommand("usp_Attendance_Report_DateRange", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.Add("@FromDate", SqlDbType.Date).Value = DateTime.Parse(FromDate);
                cmd.Parameters.Add("@ToDate", SqlDbType.Date).Value = DateTime.Parse(ToDate);

                conn.Open();
                dt.Load(cmd.ExecuteReader());
            }

            List<ExpandoObject> list = new();

            foreach (DataRow row in dt.Rows)
            {
                IDictionary<string, object> item = new ExpandoObject();

                foreach (DataColumn col in dt.Columns)
                {
                    item[col.ColumnName] =
                        row[col] == DBNull.Value ? null : row[col];
                }

                list.Add((ExpandoObject)item);
            }

            return Ok(list);
        }


        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetEmpData(string FromDate, string ToDate, string EmployeeCode)
        {
            string fDate = FromDate.Replace("\"", "");
            string tDate = ToDate.Replace("\"", "");
            string empCode = EmployeeCode.Replace("\"", "");

            var parallelData = Context.ParallelDataDto
                .FromSqlRaw("EXEC GetParallelDataByDateAndEmployee @FromDate = {0}, @ToDate = {1}, @EmployeeCode = {2}", fDate, tDate, empCode)
                .ToList();

            return Ok(parallelData);
        }

        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetEmpDataExtraHours(string FromDate, string ToDate, string EmployeeCode)
        {
            string fDate = FromDate.Replace("\"", "");
            string tDate = ToDate.Replace("\"", "");
            string empCode = EmployeeCode.Replace("\"", "");

            var parallelData = Context.EmployeeAttendance
                .FromSqlRaw("EXEC GetEmployeeExtraHours @FromDate = {0}, @ToDate = {1}, @EmployeeCode = {2}", fDate, tDate, empCode)
                .ToList();

            return Ok(parallelData);
        }



        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetOndutyReport(string FromDate, string ToDate, string EmployeeCode)
        {
            string fDate = FromDate.Replace("\"", "");
            string tDate = ToDate.Replace("\"", "");
            string empCode = EmployeeCode.Replace("\"", "");

            var parallelData = Context.OndutyReport
                .FromSqlRaw("EXEC GetEmployeeExtraHours_Demo @FromDate = {0}, @ToDate = {1}, @EmployeeCode = {2}", fDate, tDate, empCode)
                .ToList();

            return Ok(parallelData);
        }



        [HttpPost]
        [Produces("application/json")]
        public IActionResult SendComEmailtest(string remail, string body, string subject)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(remail))
                    throw new ArgumentException("Recipient email is required.", nameof(remail));
                if (string.IsNullOrWhiteSpace(body))
                    throw new ArgumentException("Email body is required.", nameof(body));
                if (string.IsNullOrWhiteSpace(subject))
                    throw new ArgumentException("Email subject is required.", nameof(subject));
                string bosynew = 
                    "Dear sir, Request for L2-Approval ,login into IP Address http://192.168.111.101:8050/ to Approve" + body.Replace("\"", "");
                string tremail = remail.Replace("\"", "");
                string tbody = bosynew; 
                string tsubject = subject.Replace("\"", "");

                using (MailMessage mm = new MailMessage("mes@embedits.com", tremail))
                {
                    mm.Subject = tsubject;
                    mm.Body = tbody;
                    mm.IsBodyHtml = true;

                    using (SmtpClient smtp = new SmtpClient("smtp.gmail.com", 587))
                    {
                        smtp.EnableSsl = true;
                        smtp.UseDefaultCredentials = false;

                        smtp.Credentials = new NetworkCredential("mes@embedits.com", "dnvo mbgs msgp yemm"); 
                        smtp.DeliveryMethod = SmtpDeliveryMethod.Network;

                        smtp.Send(mm);
                    }
                }

                var result = Context.valresult.FromSqlInterpolated($"EXEC getemailst").ToList();  
                return Ok(result);  
            }
            catch (SmtpException smtpEx)
            {
                Console.WriteLine($"SMTP Error: {smtpEx.Message}");
                return StatusCode(500, new { Message = "Failed to send email due to SMTP error.", Error = smtpEx.Message });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
                return StatusCode(500, new { Message = "Failed to send email.", Error = ex.Message });
            }
        }
        
        [HttpPost]
        [Produces("application/json")]
        public IActionResult SendL1Email(string remail, string body, string subject)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(remail))
                    throw new ArgumentException("Recipient email is required.", nameof(remail));
                if (string.IsNullOrWhiteSpace(body))
                    throw new ArgumentException("Email body is required.", nameof(body));
                if (string.IsNullOrWhiteSpace(subject))
                    throw new ArgumentException("Email subject is required.", nameof(subject));
                string bosynew = 
                    "Dear sir, Request for L1-Approval ,login into IP Address http://192.168.111.101:8050/ to Approve" + body.Replace("\"", "");
                string tremail = remail.Replace("\"", "");
                string tbody = bosynew; 
                string tsubject = subject.Replace("\"", "");

                using (MailMessage mm = new MailMessage("mes@embedits.com", tremail))
                {
                    mm.Subject = tsubject;
                    mm.Body = tbody;
                    mm.IsBodyHtml = true;

                    using (SmtpClient smtp = new SmtpClient("smtp.gmail.com", 587))
                    {
                        smtp.EnableSsl = true;
                        smtp.UseDefaultCredentials = false;

                        smtp.Credentials = new NetworkCredential("mes@embedits.com", "dnvo mbgs msgp yemm");  
                        smtp.DeliveryMethod = SmtpDeliveryMethod.Network;

                        smtp.Send(mm);
                    }
                }

                var result = Context.valresult.FromSqlInterpolated($"EXEC getemailst").ToList(); 
                return Ok(result); 
            }
            catch (SmtpException smtpEx)
            {
                Console.WriteLine($"SMTP Error: {smtpEx.Message}");
                return StatusCode(500, new { Message = "Failed to send email due to SMTP error.", Error = smtpEx.Message });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
                return StatusCode(500, new { Message = "Failed to send email.", Error = ex.Message });
            }
        }


         

        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetEmployeeSalaryById(string empId)
        {
            if (!int.TryParse(empId, out int empIdInt))
            {
                return BadRequest("Invalid employee ID.");
            }

            var salaryData = Context.EmployeeSalary
                .FromSqlRaw("EXEC GetEmployeeSalaryById @Emp_Id = {0}", empIdInt)
                .AsEnumerable()
                .FirstOrDefault();

            if (salaryData == null)
                return NotFound();

            return Ok(salaryData);
        }

         
         public IActionResult MissedPunch()
        {
            if (HttpContext.Session.GetString("uname") == null)
            {
                return RedirectToAction("Index", "Login");
            }
            else

            {
                return View();
            }
        }
         
        
        public IActionResult LeaveReports()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        } 
        public IActionResult AttendanceMaster()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("Index", "Login");
            }
            else
            { return View(); }
        }
                
        
        public IActionResult ATMaster()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("Index", "Login");
            }
            else
            { return View(); }
        }      
        public IActionResult AttendanceDaily()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("Index", "Login");
            }
            else
            { return View(); }
        }
         

        [HttpGet]
        [Produces("application/xml")]
        public IActionResult sendcomemail(string remail, string body, string subject)
        {
            string tremail = remail.Replace("\"", "");
            string tbody = body.Replace("\"", "");
            string tsubject = subject.Replace("\"", "");
            var result = Context.valresult.FromSqlInterpolated($"getemailst").ToList();

            using (MailMessage mm = new MailMessage("mes@embedits.com", tremail))
            {

                mm.Subject = subject;
                mm.Body = body;

                mm.IsBodyHtml = true;
                SmtpClient smtp = new SmtpClient();

                smtp.Host = "smtp.gmail.com";
                smtp.Port = 587;
                smtp.EnableSsl = true;
                smtp.UseDefaultCredentials = false;
                smtp.Credentials = new NetworkCredential("mes@embedits.com", "Mes@2025");
                smtp.DeliveryMethod = SmtpDeliveryMethod.Network;



            }

            return Ok(result);

        }


         
        [HttpGet]
        public IActionResult GetEmployedetails(string empId , string username)
        {
            string tEmpID = empId.Replace("\"", "");
            string tusername = username.Replace("\"", "");

            var details = Context.empdetails
                .FromSqlInterpolated($"EXEC GetdetailsById @EmpID={tEmpID}, @Username={tusername}")
                .AsEnumerable()
                .FirstOrDefault();

            if (details != null)
            {
                var result = new
                {
                    nameOfEmployee = details.NameOfEmployee,
                    department = details.Department,
                    designation = details.Designation,
                    cl = details.CL,
                    sl = details.SL,
                    el = details.EL,
                    Compoff = details.CoffList,
                    imageUrl = string.IsNullOrEmpty(details.ImageUrl)
                        ? "/images/default-user.png"
                        : details.ImageUrl.Replace("E:\\New folder\\Inventory\\Inventory\\wwwroot", "").Replace("\\", "/")
                };

                return Json(result);
            }
            else
            {
                return Json(null);
            }
        }



        [HttpGet]
        public IActionResult GetEmployeename(string empId)  
        {
            string tEmpID = empId.Replace("\"", "");

            var details = Context.empname
                .FromSqlInterpolated($"EXEC GetEmployeeNameById @EmpID={tEmpID}")
                .AsEnumerable()
                .FirstOrDefault();

            if (details != null)
            {
                return Json(details.Name);
            }
            else
            {
                return Json(null);
            }
        }

       

        [HttpGet]
        [Produces("application/json")]
        public IActionResult Employeereport()
        {

            var result = Context.EmployeeModel
             .FromSqlInterpolated($"EXEC Employeereport ")
             .ToList();

            return Ok(result);

        }
        [HttpGet]
        [Produces("application/json")]
        public IActionResult Employeereport_left()
        {

            var result = Context.EmployeeModel
             .FromSqlInterpolated($"EXEC Employeereport_left ")
             .ToList();

            return Ok(result);

        }

        [HttpGet]
        [Produces("application/json")]
        public IActionResult Get_Employees_Absent_3Days()
        {

            var result = Context.EmployeeModel
             .FromSqlInterpolated($"EXEC Get_Employees_Absent_3Days ")
             .ToList();

            return Ok(result);

        }
         
      
        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetOnduty(string docnum)
        {
            string tdocnum = docnum.Replace("\"", "");

            var menudet = Context.OnDutyDetails.FromSqlRaw("EXEC GetOnDutyL1status @DocumentNumber = {0}", tdocnum).ToList();

            return Ok(menudet);
        }

        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetLeaveform1(string docnum)
        {
            string tdocnum = docnum.Replace("\"", "");

            var menudet = Context.LeaveRequest.FromSqlRaw("EXEC GetLeaveformL1status @DocumentNumber = {0}", tdocnum).ToList();

            return Ok(menudet);
        }


        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetGatepass1(string docnum)
        {
            string tdocnum = docnum.Replace("\"", "");

            var menudet = Context.GatepassApproval.FromSqlRaw("EXEC GetGatepassL1status @DocumentNumber= {0}", tdocnum).ToList();

            return Ok(menudet);
        } 
        
        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetGatepass2(string docnum)
        {
            string tdocnum = docnum.Replace("\"", "");

            var menudet = Context.GatepassApproval.FromSqlRaw("EXEC GetGatepassL2status @DocumentNumber= {0}", tdocnum).ToList();

            return Ok(menudet);
        }
         


        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetGatepassReport()
        {
            var menudet = Context.GatepassApproval.FromSqlRaw("EXEC GetGatepassReport").ToList();

            return Ok(menudet);
        }

         


        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetLeavesReport()
        {
            var menudet = Context.EmployeeLeaveRequest.FromSqlRaw("EXEC GetLeavesReport").ToList();

            return Ok(menudet);
        }





        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetleaveReport(string FromDate, string ToDate)
        {
            var p1 = new SqlParameter("@FromDate", FromDate);
            var p2 = new SqlParameter("@ToDate", ToDate);

            var result = Context.EmployeeLeaveRequest
                .FromSqlRaw("EXEC GetEmployeeLeaveRequestsByDate @FromDate, @ToDate", p1, p2)
                .ToList();

            return Ok(result);
        }

         
        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetOndutyl2(string docnum)
        {
            string tdocnum = docnum.Replace("\"", "");

            var menudet = Context.OnDutyDetails.FromSqlRaw("EXEC GetOnDutyL2status @DocumentNumber = {0}", tdocnum).ToList();


            return Ok(menudet);
        }


        [HttpGet]
        [Produces("application/json")]
        public ActionResult Getleavel2(string docnum)
        {
            string tdocnum = docnum.Replace("\"", "");

            var menudet = Context.LeaveRequest.FromSqlRaw("EXEC GetleaveL2status @DocumentNumber = {0}", tdocnum).ToList();


            return Ok(menudet);
        }
        

        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetApprovel1()
        {
            var menudet = Context.OnDutyDetails.FromSqlInterpolated($"EXEC SPGetOndutyl1approve").ToList();
            return Ok(menudet);
        }


        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetApprovel2()
        {
            var menudet = Context.OnDutyDetails.FromSqlInterpolated($"EXEC SPGetOndutyl2approve").ToList();
            return Ok(menudet);
        }


        [HttpGet]
        [Produces("application/json")]

        public ActionResult GetOndutydetailsReport()
        {
            var menudet = Context.OnDutyDetails.FromSqlInterpolated($"EXEC SPGetOndutyReport").ToList();
            return Ok(menudet);
        }


        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetleaveApprovel2()
        {
            var menudet = Context.LeaveRequest.FromSqlInterpolated($"EXEC SPGetleavel2approve").ToList();
            return Ok(menudet);
        }
        

        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetApproveleave1()
        {
            var menudet = Context.LeaveRequest.FromSqlInterpolated($"EXEC SPGetleavel1approve").ToList();
            return Ok(menudet);
        }



        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetApprovegatepass1()
        {
            var menudet = Context.GatepassApproval.FromSqlInterpolated($"EXEC SPGatepass1approve").ToList();
            return Ok(menudet);
        }

 
        [HttpGet]
        [Produces("application/json")]
        public ActionResult GetApprovegatepass2()
        {
            var menudet = Context.GatepassApproval.FromSqlInterpolated($"EXEC SPGatepassl2approve").ToList();
            return Ok(menudet);
        }

  
        [HttpGet]
        [Produces("application/json")]
        public ActionResult Getl1reject()
        {
            var menudet = Context.OnDutyDetails.FromSqlInterpolated($"EXEC SPGetOndutyl1Reject").ToList();
            return Ok(menudet);    
        }


        [HttpGet]
        [Produces("application/json")]
        public ActionResult Getl2reject()
        {
            var menudet = Context.OnDutyDetails.FromSqlInterpolated($"EXEC SPGetOndutyl2Reject").ToList();
            return Ok(menudet);   
        }
 
        [HttpGet]
        [Produces("application/json")]
        public ActionResult Getl1leavereject()
        {
            var menudet = Context.LeaveRequest.FromSqlInterpolated($"EXEC SPGetleavel1Reject").ToList();
            return Ok(menudet);   
        }

        [HttpGet]
        [Produces("application/json")]
        public ActionResult Getl1gatepassreject()
        {
            var menudet = Context.GatepassApproval.FromSqlInterpolated($"EXEC SPGatepass1Reject").ToList();
            return Ok(menudet);
        }



        [HttpGet]
        [Produces("application/json")]
        public ActionResult Getl1Packingreject()
        {
            var menudet = Context.GatepassApproval.FromSqlInterpolated($"EXEC SPPacking1Reject").ToList();
            return Ok(menudet);
        }
 
        [HttpGet]
        [Produces("application/json")]
        public ActionResult Getl2gatepassreject()
        {
            var menudet = Context.GatepassApproval.FromSqlInterpolated($"EXEC SPGatepassl2Reject").ToList();
            return Ok(menudet);
        }

        [HttpGet]
        [Produces("application/json")]
        public ActionResult Getl2leavereject()
        {
            var menudet = Context.LeaveRequest.FromSqlInterpolated($"EXEC SPGetleavel2Reject").ToList();
            return Ok(menudet);
        }

       
        public class inventory : Controller
        {
            public IActionResult Index()
            {
                return View();
            }  
        }  

         

    }
}
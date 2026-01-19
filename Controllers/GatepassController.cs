using DocumentFormat.OpenXml.InkML;
using Microsoft.AspNetCore.Mvc;
using System.Net.Mail;
using System.Net;
using System.Data;
using System.Dynamic;
using EmbdHRMS.Helpers;
using EmbdHRMS.Models;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using EmbdHRMS.Data;

namespace EmbdHRMS.Controllers
{
    public class GatepassController : Controller
    {
        private readonly IConfiguration configuration;

        private EmbdHRMSContext Context;
        private object _configuration;

        public GatepassController(EmbdHRMSContext dbContext, IConfiguration _configuration)
        {
            Context = dbContext;
            configuration = _configuration;
        }

        public IActionResult Index()
        {
            return View();
        }


        public IActionResult Gatepass()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }



        public IActionResult GatepassApproval1()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult GatepassApproval2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }



        [HttpPost]
        [Produces("application/json")]
        public ActionResult GetEmail(string Name)

        {
            var menudet = Context.GetEmail.FromSqlInterpolated($"GetAssistantEmailsByEmpID @EmpId = {Name}").ToList();

            return Ok(menudet);

        }




        [HttpPost]
        [Produces("application/json")]
        public IActionResult SendL1Email(string remail, string body, string subject)
        {
            try
            {
                // Validate inputs
                if (string.IsNullOrWhiteSpace(remail))
                    throw new ArgumentException("Recipient email is required.", nameof(remail));
                if (string.IsNullOrWhiteSpace(body))
                    throw new ArgumentException("Email body is required.", nameof(body));
                if (string.IsNullOrWhiteSpace(subject))
                    throw new ArgumentException("Email subject is required.", nameof(subject));
                string bosynew =
                    "Dear sir, Request for L1-Approval ,login into IP Address http://192.168.111.101:8050/ to Approve" + body.Replace("\"", "");
                // Remove unwanted quotes (if needed)
                string tremail = remail.Replace("\"", "");
                string tbody = bosynew;// body.Replace("\"", "");
                string tsubject = subject.Replace("\"", "");

                // Configure the email
                using (MailMessage mm = new MailMessage("mes@embedits.com", tremail))
                {
                    mm.Subject = tsubject;
                    mm.Body = tbody;
                    mm.IsBodyHtml = true;

                    // Configure SMTP client
                    using (SmtpClient smtp = new SmtpClient("smtp.gmail.com", 587))
                    {
                        smtp.EnableSsl = true;
                        smtp.UseDefaultCredentials = false;

                        // Ensure credentials are securely stored and loaded
                        smtp.Credentials = new NetworkCredential("mes@embedits.com", "dnvo mbgs msgp yemm"); // Replace with secure credentials source
                        smtp.DeliveryMethod = SmtpDeliveryMethod.Network;

                        // Send the email
                        smtp.Send(mm);
                    }
                }

                var result = Context.valresult.FromSqlInterpolated($"EXEC getemailst").ToList(); // Ensure this SQL call is correct
                return Ok(result); // Return the result in JSON format
            }
            catch (SmtpException smtpEx)
            {
                // Specific logging for SMTP errors
                Console.WriteLine($"SMTP Error: {smtpEx.Message}");
                return StatusCode(500, new { Message = "Failed to send email due to SMTP error.", Error = smtpEx.Message });
            }
            catch (Exception ex)
            {
                // General error handling
                Console.WriteLine($"Error: {ex.Message}");
                return StatusCode(500, new { Message = "Failed to send email.", Error = ex.Message });
            }
        }


        [HttpPost]
        public ActionResult GatepassExec(string Name)
        {
            var menudet = Context.GatePassExec
                                 .FromSqlInterpolated($"insertexecError @sql = {Name}")
                                 .ToList();

            return Ok(menudet);
        }


        [HttpGet]
        public IActionResult GetEmployedetails(string empId, string username)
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




    }
}

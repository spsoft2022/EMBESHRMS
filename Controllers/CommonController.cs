using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmbdHRMS.Data;
using EmbdHRMS.Models;
using DocumentFormat.OpenXml.InkML;

namespace EmbdHRMS.Controllers
{
    public class CommonController : Controller
    {
        private readonly IConfiguration _configuration;
        private readonly EmbdHRMSContext _context;

        public CommonController(EmbdHRMSContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        [HttpGet]
        [Produces("application/xml")]
        public IActionResult GetDepartment()
        {
            var departments = _context.DepartmentModel
                .FromSqlRaw("EXEC SPGetDepartments")
                .ToList();

            return Ok(departments);  
        }

        [HttpGet]
        [Produces("application/xml")]

        public ActionResult GetRole()
        {
            var menuurl = _context.RoleModel.FromSqlInterpolated($"SPGetRoles").ToList();

            return Ok(menuurl);

        }

        [HttpGet]
        [Produces("application/xml")]
        public ActionResult GetMenuAcc()

        {
            var menudet = _context.getmenu.FromSqlInterpolated($"getmenuacc").ToList();

            return Ok(menudet);

        }

        [HttpPost]
        public IActionResult ApproveOnduty(string documentNumbers)
        {
            var result = _context.InsertExec
                .FromSqlInterpolated($"EXEC ApproveOnDuty @DocumentNumbers = {documentNumbers}")
                .ToList();

            return Ok(result);
        }

        [HttpPost]
        public IActionResult ApproveOndutyL2(string documentNumbers)
        {
            var result = _context.InsertExec
                .FromSqlInterpolated($"EXEC ApproveOnDutyL2 @DocumentNumbers = {documentNumbers}")
                .ToList();

            return Ok(result);
        }


        [HttpPost]
        [Produces("application/xml")]
        public ActionResult GetExec(string Name)
        {

            var menudet = _context.InsertExec.FromSqlInterpolated($"insertexec @sql = {Name}").ToList();

            return Ok(menudet);

        }
        [HttpPost]
        public ActionResult OndutyExec(string Name)
        {
            var menudet = _context.OndutyExec
                                 .FromSqlInterpolated($"insertexecError @sql = {Name}")
                                 .ToList();

            return Ok(menudet);
        }
        [HttpPost]
        public IActionResult ApproveLeaveRequests(string documentNumbers)
        {
            var result = _context.InsertExec
                .FromSqlInterpolated($"EXEC ApproveLeaveRequests @DocumentNumbers = {documentNumbers}")
                .ToList();

            return Ok(result);
        }

        [HttpPost]
        public IActionResult ApproveLeaveRequestsL2(string documentNumbers)
        {
            var result = _context.InsertExec
                .FromSqlInterpolated($"EXEC ApproveLeaveRequestsL2 @DocumentNumbers = {documentNumbers}")
                .ToList();

            return Ok(result);
        }


        [HttpPost]
        [Produces("application/json")]
        public ActionResult GetEmail(string Name)

        {
            var menudet = _context.GetEmail.FromSqlInterpolated($"GetAssistantEmailsByEmpID @EmpId = {Name}").ToList();

            return Ok(menudet);

        }



        [HttpPost]
        public ActionResult GatepassExec(string Name)
        {
            var menudet = _context.GatePassExec
                                 .FromSqlInterpolated($"insertexecError @sql = {Name}")
                                 .ToList();

            return Ok(menudet);
        }


    }
}

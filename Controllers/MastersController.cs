using DocumentFormat.OpenXml.InkML;
using EmbdHRMS.Data;
using Microsoft.AspNetCore.Mvc;
using System.Data;
using Microsoft.EntityFrameworkCore;
namespace EmbdHRMS.Controllers
{
    public class MastersController : Controller
    {
        private readonly IConfiguration _configuration;
        private readonly EmbdHRMSContext _context;

        public MastersController(EmbdHRMSContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        public IActionResult Index()
        {
            return View();
        }

        public IActionResult Users()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult UserManagementAdd()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        [HttpGet]
        [Produces("application/xml")]

        public ActionResult getusermenu(string empid)
        {
            string tempid = empid.Replace("\"", "");
            var menuurl = _context.getmenu.FromSqlInterpolated($"sp_getusermenu @empid={tempid}").ToList();

            return Ok(menuurl);

        }
        [HttpGet]
        [Produces("application/xml")]
        public ActionResult GetReqid()
        {
            var empid = HttpContext.Session.GetString("empid");
            var dept = HttpContext.Session.GetString("department");

            if (string.IsNullOrEmpty(empid))
            {
                return BadRequest("EmpID not found in session");
            }

            // 🔐 For non-admin users, department is mandatory
            if (empid != "EISAdmin" && string.IsNullOrEmpty(dept))
            {
                return BadRequest("Department not found in session");
            }

            var menudet = _context.dropdownData
                .FromSqlInterpolated($@"
            EXEC dbo.SPGetleaveformreqidbydept 
                @Department = {dept},
                @EmpID = {empid} ")
                .AsNoTracking()
                .ToList();

            return Ok(menudet);

        }


        [HttpGet]
        [Produces("application/xml")]
        public ActionResult Get2Reqid()
        {

            var menudet = _context.dropdownData.FromSqlInterpolated($"SPGetleaveform2").ToList();

            return Ok(menudet);

        }

        [HttpGet]
        [Produces("application/xml")]
        public ActionResult GetDocnumber()
        {

            var menudet = _context.dropdownData.FromSqlInterpolated($"SPGetOnDutyDocnumber").ToList();

            return Ok(menudet);

        }

        [HttpGet]
        [Produces("application/xml")]
        public ActionResult GetDocnumber2()
        {

            var menudet = _context.dropdownData.FromSqlInterpolated($"SPGetOnDutyDocnumber2").ToList();

            return Ok(menudet);

        }

        [Produces("application/xml")]
        public ActionResult getusers()
        {

            var menuurl = _context.UserManagementModel.FromSqlInterpolated($"SPGetUsers").ToList();

            return Ok(menuurl);

        }

    }
}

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

        [Produces("application/xml")]
        public ActionResult getusers()
        {

            var menuurl = _context.UserManagementModel.FromSqlInterpolated($"SPGetUsers").ToList();

            return Ok(menuurl);

        }

    }
}


using EmbdHRMS.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmbdHRMS.Models;
using static EmbdHRMS.Models.EmbdHRMS;

namespace Inventory.Controllers
{
    public class LoginController : Controller


    {

        private EmbdHRMSContext Context;

        public LoginController(EmbdHRMSContext dbContext)
        {
            Context = dbContext;

        }

        public IActionResult Index()
        {
            return View();
        }

        [HttpGet]
        public IActionResult allogin(string username, string auth, string station)
        {

            var empRecord = Context.ValuserModel.FromSqlInterpolated($"uservalid @uname = {username}, @auth = {auth}").ToList();
            var t = "";
            var S = "";
            var p = "";
            var q = "";
            var r = "";
            var d = "";
            for (int i = 0; i < 1; i++)
            {
                t = empRecord[i].RESULT;
                S = empRecord[i].PWCH;
                p = empRecord[i].USERNAME;
                q = empRecord[i].USERROLE;
                r = empRecord[i].EMPID;
                d = empRecord[i].DEPARTMENT;
            }



            if
                (
                   t == "valid"
                )
            {

                {
                    HttpContext.Session.SetString("uname", username);
                    HttpContext.Session.SetString("station", station);
                    HttpContext.Session.SetString("name", p);
                    HttpContext.Session.SetString("roles", q);
                    HttpContext.Session.SetString("empid", r);
                    HttpContext.Session.SetString("department", d ?? "");


                    string userLogo = GetUserLogo(p);

                    HttpContext.Session.SetString("userLogo", userLogo);
                    return RedirectToAction("Index", "Home");
                }


            }
            else
            {
                return View();
            }

        }

        private string GetUserLogo(string username)
        {
            string[] colors = {
            "#3498db", "#e74c3c", "#2ecc71", "#9b59b6",
            "#f39c12", "#1abc9c", "#e67e22", "#2c3e50",
            "#d35400", "#8e44ad", "#16a085", "#f1c40f"
        };

            int colorIndex = Math.Abs(username.GetHashCode()) % colors.Length;
            string userColor = colors[colorIndex];

            string userInitial = username.ToUpper()[0].ToString();

            return $"{userInitial}-{userColor}";
        }

        [HttpGet]
        [Produces("application/xml")]
        public ActionResult getdista(string empid)

        {
            string tempid = empid.Replace("\"", "");
            var menudet = Context.showstation.FromSqlInterpolated($"sp_showsta @empid={tempid}").ToList();

            return Ok(menudet);

        }

        [HttpGet]

        public JsonResult Menu(string runame)
        {



            var menudet = Context.MenuModel.FromSqlInterpolated($"getmenu @uname = {runame}").ToList();

            return Json(menudet);

        }

        [HttpGet]
        [Produces("application/xml")]
        public ActionResult Getmenuurl(string menuname)
        {
            string tmenuname = menuname.Replace("\"", "");

            var menuurl = Context.MenuurlModel.FromSqlInterpolated($"getmenuurl  @id = {tmenuname}").ToList();

            return Ok(menuurl);   // ✅ NOT Json()

        }

        [HttpGet]
        public IActionResult logout()
        {

            HttpContext.Session.Clear(); ;
            return RedirectToAction("Index", "Login");

        }
    }
}
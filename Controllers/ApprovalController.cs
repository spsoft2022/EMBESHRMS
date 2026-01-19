
using System.Data;
using Microsoft.AspNetCore.Mvc;
//using Newtonsoft.Json;

namespace Inventory.Controllers
{
    public class ApprovalController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }



        public IActionResult l1approve()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult l2approve()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

       
        public IActionResult bomapproval()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult bomapproval2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult PackingApproval()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }



        public IActionResult PackingApproval2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult bomRequest()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult bomRequest2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult HRPolicy()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
        public IActionResult POApproval()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult POApproval2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


     

        public IActionResult LeaveForm()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult OnDuty()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult OnDutyApproval1()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
        public IActionResult OnDutyApproval2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult LeaveformApproval1()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
     
        
        }

        public IActionResult LeaveformApproval2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult EMPATT()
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

        public IActionResult MRApproval1()
        {
            if (HttpContext.Session.GetString("uname") == null)
            {
                return RedirectToAction("index", "login");
            }

            ViewBag.username = HttpContext.Session.GetString("uname"); 
            return View();
        }



        public IActionResult MRApproval2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            {
                return RedirectToAction("index", "login");
            }

            ViewBag.username = HttpContext.Session.GetString("uname");
            return View();
        }


        public IActionResult DeliveryChallan()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult DeliveryChallan2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult DevMaster()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult PackingMaster()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }


        }

        public IActionResult Return()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
        public IActionResult Returnl1Approve()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult Returnl2Approve()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult SilPackingmaster()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult SilPackingList()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult PackingList()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }

        public IActionResult DelApproval1()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }
        
        public IActionResult DelApproval2()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult SilPrint()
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


        public IActionResult TestingMasterReport()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


        public IActionResult POReport()
        {
            if (HttpContext.Session.GetString("uname") == null)
            { return RedirectToAction("index", "login"); }
            else

            { return View(); }
        }


     



    }
}

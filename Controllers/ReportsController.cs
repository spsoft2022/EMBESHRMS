using System.Data;
using EmbdHRMS.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;

namespace EmbdHRMS.Controllers
{
    public class ReportsController : Controller
    {
        private readonly IConfiguration _configuration;
        private readonly IWebHostEnvironment _webHostEnvironment;
        private readonly EmbdHRMSContext Context;

        public ReportsController(EmbdHRMSContext dbContext, IConfiguration configuration, IWebHostEnvironment webHostEnvironment)
        {
            Context = dbContext;
            _configuration = configuration;
            _webHostEnvironment = webHostEnvironment;
        }

        public IActionResult Index()
        {
            return View();
        }

        public IActionResult GatepassReport()
        {
            if (HttpContext.Session.GetString("uname") == null)
                return RedirectToAction("index", "login");
            return View();
        }

        public IActionResult OndutyPunchReport()
        {
            if (HttpContext.Session.GetString("uname") == null)
                return RedirectToAction("index", "login");
            return View();
        }

        public IActionResult OndutydetailsReport()
        {
            if (HttpContext.Session.GetString("uname") == null)
                return RedirectToAction("index", "login");
            return View();
        }


        [HttpPost]
        public IActionResult documents(IFormFile postedFile, string name, string refid)
        {
            try
            {
                if (postedFile == null || postedFile.Length == 0)
                {
                    return BadRequest("No file uploaded.");
                }

                // Ensure Offers folder exists
                string folderPath = Path.Combine(_webHostEnvironment.WebRootPath, "Offers");
                if (!Directory.Exists(folderPath))
                    Directory.CreateDirectory(folderPath);

                // Save file physically
                string fileName = Path.GetFileName(postedFile.FileName);
                string relativeFilePath = Path.Combine("Offers", fileName); // relative path for DB
                string fullFilePath = Path.Combine(folderPath, fileName);   // absolute path for saving

                using (FileStream fs = new FileStream(fullFilePath, FileMode.Create))
                {
                    postedFile.CopyTo(fs);
                }

                // Save metadata to DB
                string connectionString = _configuration.GetConnectionString("con");
                using (SqlConnection conn = new SqlConnection(connectionString))
                using (SqlCommand cmd = new SqlCommand("Sp_offerattchfile", conn))
                {
                    cmd.CommandType = CommandType.StoredProcedure;

                    cmd.Parameters.Add("@filepath", SqlDbType.VarChar, -1)
                        .Value = relativeFilePath.Replace("/", "\\");
                    cmd.Parameters.Add("@name", SqlDbType.NVarChar, 200)
                        .Value = string.IsNullOrEmpty(name) ? (object)DBNull.Value : name;
                    cmd.Parameters.Add("@refid", SqlDbType.NVarChar, 200)
                        .Value = string.IsNullOrEmpty(refid) ? (object)DBNull.Value : refid;

                    conn.Open();
                    int rows = cmd.ExecuteNonQuery();

                    if (rows == 0)
                    {
                        return StatusCode(500, "Insert failed. No rows affected.");
                    }
                }

                return Ok(new { success = true, message = "File uploaded and saved successfully!" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

    }
}

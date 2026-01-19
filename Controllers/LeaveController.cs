using System.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

[ApiController]
[Route("api/[controller]")]
public class LeaveController : Controller
{
    private readonly string _connectionString;

    public LeaveController(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("con");
    }

    [HttpPost("SaveLeaveRequest")]
    public async Task<IActionResult> SaveLeaveRequest([FromBody] LeaveRequestDto request)
    {
        if (request == null)
            return BadRequest(new { success = false, message = "Invalid request data." });

        try
        {
            using var con = new SqlConnection(_connectionString);
            using var cmd = new SqlCommand("InsertEmployeeLeaveRequest", con);
            cmd.CommandType = CommandType.StoredProcedure;

            // === Required Parameters ===
            cmd.Parameters.AddWithValue("@EmployeeCode", request.EmployeeCode ?? (object)DBNull.Value);
            cmd.Parameters.AddWithValue("@RequestDate", request.RequestDate);
            cmd.Parameters.AddWithValue("@Name", request.Name ?? (object)DBNull.Value);
            cmd.Parameters.AddWithValue("@LeaveType", request.LeaveType ?? (object)DBNull.Value);
            cmd.Parameters.AddWithValue("@Designation", request.Designation ?? (object)DBNull.Value);
            cmd.Parameters.AddWithValue("@Department", request.Department ?? (object)DBNull.Value);
            cmd.Parameters.AddWithValue("@FromDate", request.FromDate);
            cmd.Parameters.AddWithValue("@ToDate", request.ToDate);
            cmd.Parameters.AddWithValue("@NumDays", request.NumDays.ToString()); // SP expects string

            // === Balance & Applied Leaves (as string, exactly as SP expects) ===
            cmd.Parameters.AddWithValue("@CLBalance", request.ClBalance.ToString("F2"));
            cmd.Parameters.AddWithValue("@ELBalance", request.ElBalance.ToString("F2"));
            cmd.Parameters.AddWithValue("@CoffBalance", request.CoffBalance.ToString("F2"));
            cmd.Parameters.AddWithValue("@SLBalance", request.SlBalance.ToString("F2"));

            cmd.Parameters.AddWithValue("@CLLeave", request.ClApplied.ToString("F2"));
            cmd.Parameters.AddWithValue("@ELLeave", request.ElApplied.ToString("F2"));
            cmd.Parameters.AddWithValue("@CoffLeave", request.CoffApplied.ToString("F2"));
            cmd.Parameters.AddWithValue("@SLLeave", request.SlApplied.ToString("F2"));

            cmd.Parameters.AddWithValue("@Remarks", request.Remarks ?? (object)DBNull.Value);

            // === NEW: Half-Day Session Parameters ===
            cmd.Parameters.AddWithValue("@FromDateSession",
                string.IsNullOrEmpty(request.FromDateSession) ? (object)DBNull.Value : request.FromDateSession);

            cmd.Parameters.AddWithValue("@ToDateSession",
                string.IsNullOrEmpty(request.ToDateSession) ? (object)DBNull.Value : request.ToDateSession);

            // === Output Parameter ===
            var returnMsg = new SqlParameter("@ReturnMessage", SqlDbType.NVarChar, 500)
            {
                Direction = ParameterDirection.Output
            };
            cmd.Parameters.Add(returnMsg);

            await con.OpenAsync();
            await cmd.ExecuteNonQueryAsync();
            string message = returnMsg.Value?.ToString() ?? "Leave request processed.";

            // Normalize message to lower once
                string msg = message.ToLower().Trim();

                // Error keywords
                string[] errorKeywords =
                {
                "error", "rejected", "duplicate", "insufficient",
                "not allowed", "overlapping", "failed", "invalid"
                };

                // Success keywords
                string[] successKeywords =
                {
                "success", "applied", "submitted", "created"
                };

                // Check error first (priority)
                bool isError = errorKeywords.Any(k => msg.Contains(k));

                // Check success ONLY if no error
                bool isSuccess = !isError && successKeywords.Any(k => msg.Contains(k));

                return Ok(new
                {
                success = isSuccess,
                message = message.Trim()
                });


        }
        catch (Exception ex)
        {
            // Log exception in real app (Serilog, etc.)
            return StatusCode(500, new
            {
                success = false,
                message = "Server error. Please try again later."
                // + ex.Message // Remove in production
            });
        }
    }
}
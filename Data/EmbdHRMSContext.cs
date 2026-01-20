
using Microsoft.EntityFrameworkCore;
using EmbdHRMS.Models;
using static EmbdHRMS.Models.EmbdHRMS;

namespace EmbdHRMS.Data
{
    public class EmbdHRMSContext : DbContext
    {
        public EmbdHRMSContext(DbContextOptions<EmbdHRMSContext> options) : base(options)
        {
        }

        public virtual DbSet<ValuserModel> ValuserModel { get; set; }
        public virtual DbSet<OnDutyDetails> OnDutyDetails { get; set; }
        public virtual DbSet<GatepassApproval> GatepassApproval { get; set; }
        public virtual DbSet<EmployeeLeaveRequest> EmployeeLeaveRequest { get; set; }

        public DbSet<AttendanceResultModel> AttendanceResultModel { get; set; }
        public DbSet<ShiftCountModel> ShiftCountModel { get; set; }
        public DbSet<ShiftDashboardSummary> ShiftDashboardSummary { get; set; }
        public virtual DbSet<EmployeeShiftData> EmployeeShiftData { get; set; }
        public virtual DbSet<Absentlist> Absentlist { get; set; }

        public virtual DbSet<AttendanceSummary> AttendanceSummary { get; set; }
        public virtual DbSet<punchdetails> punchdetails { get; set; }

        public virtual DbSet<ParallelDataDto> ParallelDataDto { get; set; }
        public virtual DbSet<EmployeeSalary> EmployeeSalary { get; set; }

        public virtual DbSet<EmployeeAttendance> EmployeeAttendance { get; set; }
        public virtual DbSet<OndutyReport> OndutyReport { get; set; }

        public virtual DbSet<valresult> valresult { get; set; }
        public virtual DbSet<empdetails> empdetails { get; set; }
        public virtual DbSet<empname> empname { get; set; }
        public virtual DbSet<LeaveRequest> LeaveRequest { get; set; }
        public virtual DbSet<EmployeeModel> EmployeeModel { get; set; }

        public virtual DbSet<showstation> showstation { get; set; }
        public virtual DbSet<MenuModel> MenuModel { get; set; }
        public virtual DbSet<MenuurlModel> MenuurlModel { get; set; }
        public virtual DbSet<GetEmail> GetEmail { get; set; }
        public virtual DbSet<GatePassExec> GatePassExec { get; set; }
        public virtual DbSet<DepartmentModel> DepartmentModel { get; set; }
        public virtual DbSet<RoleModel> RoleModel { get; set; }
        public virtual DbSet<getmenu> getmenu { get; set; }
        public virtual DbSet<dropdownData> dropdownData { get; set; }

        public virtual DbSet<UserManagementModel> UserManagementModel { get; set; }
        public virtual DbSet<OndutyExec> OndutyExec { get; set; }


        public virtual DbSet<InsertExec> InsertExec { get; set; }




    }
}

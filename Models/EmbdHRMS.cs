using System.ComponentModel.DataAnnotations;
using EmbdHRMS.Models;
using Microsoft.EntityFrameworkCore;


namespace EmbdHRMS.Models
{
    public class EmbdHRMS
    {

        public class ValuserModel
        {
            [Key]
            public string EMPID { get; set; }
            public string USERROLE { get; set; }
            public string USERNAME { get; set; }
            public string RESULT { get; set; }
            public string PWCH { get; set; }
            public string? DEPARTMENT { get; set; }
        }

        public class OnDutyDetails
        {
            [Key]
            public int Id { get; set; }

            //public DateTime Date { get; set; }

            public string? EmployeeId { get; set; }

            public string? EmployeeName { get; set; }

            public string? Designation { get; set; }

            public string? Department { get; set; }

            public string? PlaceOfVisit { get; set; }

            public string? PurposeOfVisit { get; set; }

            public TimeSpan? OutTime { get; set; }
            public TimeSpan? InTime { get; set; }

            public decimal? NoOfHours { get; set; }

            public DateTime? OutStationDutyFrom { get; set; }

            public DateTime? OutStationDutyTo { get; set; }

            public int? NoOfDays { get; set; }

            public string? ContactNo { get; set; }

            public string? Remarks { get; set; }

            public string? DocumentNumber { get; set; }

            public string? L1status { get; set; }

            public string? L2status { get; set; }
        }




        public class EmployeeLeaveRequest
        {
            [Key]
            public int? Id { get; set; }
            public string? EmployeeCode { get; set; }
            public DateTime? RequestDate { get; set; }
            public string? Name { get; set; }
            public string? LeaveType { get; set; }
            public string? Designation { get; set; }
            public string? Department { get; set; }
            public DateTime? FromDate { get; set; }
            public DateTime? ToDate { get; set; }
            public decimal? NumDays { get; set; }
            public decimal? CLBalance { get; set; }
            public decimal? ELBalance { get; set; }
            public decimal? CoffBalance { get; set; }
            public decimal? SLBalance { get; set; }
            public string? Remarks { get; set; }
            public string? DocumentNumber { get; set; }
            public string? L1Status { get; set; }
            public string? L2Status { get; set; }
            public string? Qualification { get; set; }
            public string? DOJ { get; set; }
            public string? CLLeaves { get; set; }
            public string? CoffLeaves { get; set; }
            public string? ELLeaves { get; set; }
            public string? SLLeaves { get; set; }
        }

        public class GatepassApproval
        {
            [Key]
            public int? ID { get; set; }
            //public DateTime? Date { get; set; }
            public string? LIFT { get; set; }
            public string? Name { get; set; }
            public string? EmployeeNumber { get; set; }
            public string? Designation { get; set; }
            public string? Department { get; set; }
            public TimeSpan? OutTime { get; set; }
            public TimeSpan? InTime { get; set; }
            public string? Purpose { get; set; }
            public string? tleave { get; set; }
            public string? Reason { get; set; }
            public DateTime? CreatedOn { get; set; }
            public string? DocumentNumber { get; set; }
            public string? L1status { get; set; }
            public string? L2status { get; set; }
        }
        public class valresult
        {
            [Key]
            public string? RESULT { get; set; }
        }
        public class LeaveRequest
        {
            [Key]
            public int? Id { get; set; }

            public string? EmployeeCode { get; set; }

            public DateTime? RequestDate { get; set; }

            public string? Name { get; set; }

            public string? LeaveType { get; set; }

            public string? Designation { get; set; }

            public string? Department { get; set; }

            public DateTime? FromDate { get; set; }

            public DateTime? ToDate { get; set; }

            public Decimal? NumDays { get; set; }

            public Decimal? CLBalance { get; set; }

            public Decimal? ELBalance { get; set; }

            public Decimal? CoffBalance { get; set; }

            public Decimal? SLBalance { get; set; }

            public string? Remarks { get; set; }

            public string? DocumentNumber { get; set; }

            public string? L1status { get; set; }

            public string? L2status { get; set; }
            public string? CLleaves { get; set; }
            public string? ELleaves { get; set; }
            public string? Coffleaves { get; set; }
            public string? SLleaves { get; set; }
        }
        public class EmployeeModel
        {
            [Key]
            public int? Id { get; set; }

            public string? EmpID { get; set; }
            public string? NameOfEmployee { get; set; }
            public string? Designation { get; set; }
            public string? Department { get; set; }
            public DateTime? DOJ { get; set; }
            public string? Qualification { get; set; }
            public decimal? CL { get; set; }
            public decimal? SL { get; set; }
            public decimal? EL { get; set; }
            public DateTime? Created { get; set; }
            public string? CreatedBy { get; set; }
            public decimal? CoffList { get; set; }
            public string? ImageUrl { get; set; }
            public string? Employeetype { get; set; }

            public string? Section { get; set; }

        }
        public class empname
        {
            [Key]
            public string? Name { get; set; }

        }
        public class empdetails
        {
            [Key]
            public string? NameOfEmployee { get; set; }
            public string? Department { get; set; }
            public string? Designation { get; set; }
            public decimal? CL { get; set; }
            public decimal? SL { get; set; }
            public decimal? EL { get; set; }
            public decimal? CoffList { get; set; }
            public string? ImageUrl { get; set; }
        }

        public class AttendanceResultModel
        {
            [Key]
            public string EmployeeCode { get; set; }
            public string? EmployeeName { get; set; }

            public DateTime? InTime { get; set; }
            public DateTime? OutTime { get; set; }

            public string AssignedShift { get; set; }

            public int TotalEmployees { get; set; }
        }
        public class ShiftCountModel
        {
            [Key]
            public int ShiftId { get; set; }
            public string ShiftName { get; set; }
            public int EmployeeCount { get; set; }
            public int? TotalEmployees { get; set; }
        }
        public class punchdetails
        {
            [Key]
            public string EmployeeCode { get; set; }
            public string DeviceName { get; set; }
            public DateTime FirstPunch { get; set; }
            public DateTime LastPunch { get; set; }
            public decimal WorkedHours { get; set; }
            public decimal ExtraHours { get; set; }
        }

        public class AttendanceSummary
        {
            [Key]
            public int? TotalEmployees { get; set; }
            public int? TotalPresent { get; set; }
            public int? TotalAbsent { get; set; }
            public int? TotalPresentOnRoll { get; set; }
            public int? TotalPresentContract { get; set; }
            public int? TotalAbsentOnRoll { get; set; }
            public int? TotalAbsentContract { get; set; }
        }

        public class Absentlist
        {
            [Key]
            public string? EmpID { get; set; }
            public string? NameOfEmployee { get; set; }
            public string? Department { get; set; }
            public string? Designation { get; set; }
            public string? Section { get; set; }
        }
        public class EmployeeShiftData
        {
            [Key]
            public string? EmployeeCode { get; set; }
            public DateTime? InTime { get; set; }
            public DateTime? OutTime { get; set; }
            public string? ExtraHours { get; set; }
        }

        public class ShiftDashboardSummary
        {
            [Key]
            public string? ShiftName { get; set; }
            public int? TotalEmployees { get; set; }
        }

        public class EmployeeSalary
        {
            [Key]
            public int SlNo { get; set; }
            public int? Emp_Id { get; set; }
            public string Emp_Name { get; set; }
            public string Designation { get; set; }
            public string Department { get; set; }
            public int? CTC { get; set; }
            public int? Basic { get; set; }
            public int? HRA { get; set; }
            public int? Conv { get; set; }
            public int? CEA { get; set; }
            public int? Med_Allw { get; set; }
            public int? Other_Allw { get; set; }
            public int? Gross { get; set; }
            public int? BASIC2 { get; set; }
            public int? Med_Allw2 { get; set; }
            public int? PT { get; set; }
            public int? Actual_Days { get; set; }
            public int? Present { get; set; }
            public int? W_Off { get; set; }
            public int? Holidays { get; set; }
            public int? Leaves { get; set; }
            public int? Absents { get; set; }
            public int? Paid_Days { get; set; }
            public int? Paid_Basic { get; set; }
            public int? Paid_HRA { get; set; }
            public int? Paid_Conv { get; set; }
            public int? Paid_CEA { get; set; }
            public int? Paid_Med_Allw { get; set; }
            public int? Paid_Other_Allw { get; set; }
            public int? Paid_Others { get; set; }
            public int? Gross_Salary { get; set; }
            public int? PF { get; set; }
            public int? ESI { get; set; }
            public int? PT2 { get; set; }
            public int? ADV { get; set; }
            public int? TDS { get; set; }
            public int? CANT { get; set; }
            public int? Deducted_Others { get; set; }
            public int? Total_Deduction { get; set; }
            public int? NET_PAY { get; set; }
        }



        [Keyless]
        public class ParallelDataDto
        {
            public string EmployeeCode { get; set; } = null!;

            public string EmployeeName { get; set; } = null!;

            public DateTime LogDate { get; set; }

            public string PunchRecords { get; set; } = null!;

            public string AssignedShift { get; set; } = null!;
        }


        public class OndutyReport
        {
            [Key]
            public Int64? id { get; set; }
            public string? EmployeeCode { get; set; }
            public DateTime? LogDate { get; set; }
            public DateTime? PunchIn { get; set; }
            public DateTime? PunchOut { get; set; }
            public TimeSpan? TotalDuration { get; set; }
            public int? ExtraMinutes { get; set; }

            public string? OnDutyStatus { get; set; }

            public TimeSpan? OnDutyOutTime { get; set; }
            public TimeSpan? OnDutyInTime { get; set; }
            public decimal? OnDutyHours { get; set; }
            public string? PlaceOfVisit { get; set; }
            public string? PurposeOfVisit { get; set; }


        }
        public class EmployeeAttendance
        {
            [Key]
            public Int64 id { get; set; }
            public string EmployeeCode { get; set; }
            public DateTime LogDate { get; set; }
            public DateTime PunchIn { get; set; }
            public DateTime PunchOut { get; set; }
            public TimeSpan TotalDuration { get; set; }
            public int ExtraMinutes { get; set; }
        }
        public class showstation
        {

            [Key]

            public string name { get; set; }
            public string chpw { get; set; }
            public string roles { get; set; }
        }
        public class MenuurlModel
        {

            [Key]
            public string menuurl { get; set; }
        }

        public class MenuModel
        {

            [Key]
            public string id { get; set; }
            public string parentid { get; set; }
            public string text { get; set; }
            public string subMenuWidth { get; set; }
        }

    }
}

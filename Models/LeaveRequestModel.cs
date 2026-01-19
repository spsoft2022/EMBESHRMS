public class LeaveRequestDto
{
    public string EmployeeCode { get; set; } = "";
    public string RequestDate { get; set; } = ""; 
    public string Name { get; set; } = "";
    public string LeaveType { get; set; } = "";
    public string Designation { get; set; } = "";
    public string Department { get; set; } = "";
    public string FromDate { get; set; } = "";
    public string ToDate { get; set; } = "";
    public decimal NumDays { get; set; }

    public decimal ClBalance { get; set; }
    public decimal ElBalance { get; set; }
    public decimal CoffBalance { get; set; }
    public decimal SlBalance { get; set; }

    public string? FromDateSession { get; set; }  
    public string? ToDateSession { get; set; }

    public decimal ClApplied { get; set; }
    public decimal ElApplied { get; set; }
    public decimal CoffApplied { get; set; }
    public decimal SlApplied { get; set; }

    public string Remarks { get; set; } = "";
}
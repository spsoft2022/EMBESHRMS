using System.ComponentModel.DataAnnotations;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Security.Principal;

namespace EmbdHRMS.Models
{

        public class GetEmail
        {
            [Key]
            public string? Email { get; set; }
            public string? Department { get; set; }
            public string? Name { get; set; }
            public string? Empid { get; set; }

        }

    public class GatePassExec
    {
        [Key]
        public string? Status { get; set; }
        public string? Message { get; set; }
    }
    public class DepartmentModel
    {

        [Key]
        public Int32 Slno { get; set; }
        public string Department { get; set; }


    }

    public class OndutyExec
    {
        [Key]
        public string? Status { get; set; }
        public string? Message { get; set; }
    }




    public class UserManagementModel
    {
        [Key]
        public Int32? Slno { get; set; }
        public string? UserName { get; set; }
        public string? Useremail { get; set; }
        public string? EmpId { get; set; }
        public string? Role { get; set; }
        public Int32? RoleID { get; set; }

        public string? Department { get; set; }

        public string? status { get; set; }

    }

    public class dropdownData
    {
        [Key]

        public string? displaymember { get; set; }
        public string? valmember { get; set; }


    }
    public class getmenu
    {

        [Key]
        public Int64 id { get; set; }
        public string menuheader { get; set; }

        public Int32 parentid { get; set; }
    }

    public class RoleModel
    {

        [Key]
        public Int32 Slno { get; set; }
        public string RoleName { get; set; }


    }

    public class InsertExec
    {
        [Key]
        public string? Success { get; set; }

    }


}

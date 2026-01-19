namespace EmbdHRMS.Helpers
{
    public static class ShiftHelper
    {
        public static string GetShiftName(int shiftId)
        {
            return shiftId switch
            {
                12 => "A Shift",
                15 => "B Shift",
                14 => "C Shift",
                5 => "General",
                0 => "Absent"
            };
        }
    }
}

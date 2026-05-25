using System.ComponentModel.DataAnnotations;

namespace Assignment_3_Web.Models
{
    public class Student
    {
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string FirstName { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string LastName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        [StringLength(100)]
        public string Course { get; set; } = string.Empty;

        [Required]
        public DateTime EnrollmentDate { get; set; } = DateTime.Today;

        [Range(0, 4)]
        public double GPA { get; set; }
    }
}

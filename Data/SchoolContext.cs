using Assignment_3_Web.Models;
using Microsoft.EntityFrameworkCore;

namespace Assignment_3_Web.Data
{
    public class SchoolContext : DbContext
    {
        public SchoolContext(DbContextOptions<SchoolContext> options)
            : base(options)
        {
        }

        public DbSet<Student> Students => Set<Student>();
    }
}

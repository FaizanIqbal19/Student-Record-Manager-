using Assignment_3_Web.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
    });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApi();

builder.Services.AddDbContext<SchoolContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<SchoolContext>();
    db.Database.EnsureCreated();
    if (!db.Students.Any())
    {
        db.Students.AddRange(
            new Assignment_3_Web.Models.Student
            {
                FirstName = "Ava",
                LastName = "Morgan",
                Email = "ava.morgan@example.com",
                Course = "Computer Science",
                EnrollmentDate = DateTime.Today.AddMonths(-4),
                GPA = 3.75
            },
            new Assignment_3_Web.Models.Student
            {
                FirstName = "Liam",
                LastName = "Patel",
                Email = "liam.patel@example.com",
                Course = "Business Management",
                EnrollmentDate = DateTime.Today.AddMonths(-10),
                GPA = 3.45
            });
        db.SaveChanges();
    }
}

app.UseCors();
app.UseDefaultFiles();
app.UseStaticFiles();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapControllers();

app.Run();

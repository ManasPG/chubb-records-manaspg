using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {



        public IActionResult Index()   // /student
        {

            Student student = new Student
            {
                Id = 1,
                Name = "Rahul",
                Course = "C#",
                Marks = 90
            };

            return View(student);



            //ViewData["Name"] = "Rahul";

            //ViewBag.Course = "C#";

            //TempData["Message"] = "Student registered successfully";

            //return RedirectToAction("Details");
        }

        public IActionResult Details()
        {
            return View();
        }

        public IActionResult Index2()   // /student/index2
        {
            //ViewData["Name"] = "Manas";
            //ViewData["Age"] = "25";
            //ViewData["Course"] = "Computer Science";
            //ViewData["Marks"] = "85";

            ViewBag.Name = "Manas";
            ViewBag.Age = "25";
            ViewBag.Course = "Computer Science";
            ViewBag.Marks = "85";


            List<string> studentList = new List<string>
            {
                "Manas Goswamee",
                "John Doe",
                "Patrick Jane",
                "Alice Johnson",
                "Bob Brown"
            };

            ViewBag.StudentList = studentList;

            return View();
        }
        public IActionResult FirstName()  // /student/firstname
        {
            return View();
        }

        public IActionResult LastName()  // /student/lastname
        {
            return View();
        }
    }
}

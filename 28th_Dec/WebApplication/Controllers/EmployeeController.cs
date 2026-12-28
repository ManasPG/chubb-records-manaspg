
using Microsoft.AspNetCore.Mvc;
using WebApplication.Models;

namespace WebApplication.Controllers
{
    public class EmployeeController : Controller
    {
        // HTTP GET: Display registration form
        [HttpGet]
        public IActionResult Register()
        {
            return View();
        }

        // HTTP POST: Receive submitted employee details
        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Register(Employee employee)
        {
            if (ModelState.IsValid)
            {
                return View("Details", employee);
            }

            // If validation fails, return to registration form
            return View(employee);
        }
    }
}

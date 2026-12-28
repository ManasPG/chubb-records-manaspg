
using Microsoft.AspNetCore.Mvc;

namespace WebApplication.Controllers
{
    public class MovieController : Controller
    {
        // Action 1: Index
        public IActionResult Index()
        {
            ViewData["MovieName"] = "Interstellar";
            ViewData["Director"] = "Christopher Nolan";
            ViewData["Genre"] = "Science Fiction";
            ViewData["Duration"] = "169 minutes";
            ViewData["ReleaseYear"] = 2014;

            return View();
        }

        // Action 2: Recommendations
        public IActionResult Recommendations()
        {
            ViewData["PortalName"] = "Movie Information Portal";
            ViewBag.Movies = new List<string>
            {
            "Inception",
            "The Dark Knight",
            "Tenet",
            "Oppenheimer",
            "The Prestige"
            };

            return View();
        }
    }
}

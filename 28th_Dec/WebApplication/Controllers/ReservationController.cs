
using Microsoft.AspNetCore.Mvc;

namespace WebApplication.Controllers
{
    public class ReservationController : Controller
    {
        public IActionResult Book()
        {
            // TempData stores data across redirects
            TempData["Message"] = "Your hotel reservation is confirmed!";

            // ViewData stores hotel name
            ViewData["HotelName"] = "Taj Hotel";

            // ViewBag stores room type
            ViewBag.RoomType = "Deluxe Suite";

            return RedirectToAction("Confirmation");
        }


        public IActionResult Confirmation()
        {
            // Read without consuming the TempData value
            ViewBag.Message = TempData.Peek("Message");

            // Explicitly retain the value for subsequent requests
            TempData.Keep("Message");

            return View();
        }

    }
}

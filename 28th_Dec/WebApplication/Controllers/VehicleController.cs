
using Microsoft.AspNetCore.Mvc;
using WebApplication.Models;

namespace WebApplication.Controllers
{
    public class VehicleController : Controller
    {
        // In-memory vehicle collection
        private static List<Vehicle> vehicles = new List<Vehicle>
        {
            new Vehicle
            {
                Id = 101,
                Brand = "Yamaha",
                ModelName = "R15",
                ManufacturingYear = 2026,
                Price = 190000
            },
            new Vehicle
            {
                Id = 102,
                Brand = "Royal Enfield",
                ModelName = "Classic 350",
                ManufacturingYear = 2025,
                Price = 210000
            },
            new Vehicle
            {
                Id = 103,
                Brand = "TVS",
                ModelName = "Apache RR310",
                ManufacturingYear = 2026,
                Price = 275000
            },
            new Vehicle
            {
                Id = 104,
                Brand = "Honda",
                ModelName = "CB350",
                ManufacturingYear = 2025,
                Price = 215000
            },
            new Vehicle
            {
                Id = 105,
                Brand = "Suzuki",
                ModelName = "Gixxer",
                ManufacturingYear = 2026,
                Price = 140000
            }
        };

        // Display all vehicles
        public IActionResult Index()
        {
            ViewBag.TotalVehicles = vehicles.Count;

            return View(vehicles);
        }

        // Display vehicles priced above 200000
        public IActionResult Expensive()
        {
            var expensiveVehicles = vehicles
                .Where(v => v.Price > 200000)
                .ToList();

            ViewBag.TotalVehicles = expensiveVehicles.Count;

            return View(expensiveVehicles);
        }
    }
}

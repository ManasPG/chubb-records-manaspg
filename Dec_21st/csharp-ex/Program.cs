using System;

namespace CSharpExercises
{
    internal class Program
    {
        static void Main(string[] args)
        {
            // Exercise 1: Student Management
            Console.WriteLine("=== Exercise 1: Students ===");
            Student student1 = new Student(1, "Aarav", 85, 90, 88);
            Student student2 = new Student(2, "Riya", 78, 82, 91);
            student1.DisplayDetails();
            Console.WriteLine();
            student2.DisplayDetails();

            // Exercise 2: Rectangle
            Console.WriteLine("\n=== Exercise 2: Rectangles ===");
            Rectangle rectangle1 = new Rectangle(10, 5);
            Rectangle rectangle2 = new Rectangle(8, 4);
            Console.WriteLine($"Rectangle 1 - Area: {rectangle1.CalculateArea()}, Perimeter: {rectangle1.CalculatePerimeter()}");
            Console.WriteLine($"Rectangle 2 - Area: {rectangle2.CalculateArea()}, Perimeter: {rectangle2.CalculatePerimeter()}");

            // Exercise 3: Vehicle Management
            Console.WriteLine("\n=== Exercise 3: Vehicles ===");
            Vehicle vehicle1 = new Vehicle("OD02AB1234", "Toyota", "Innova", 40);
            Vehicle vehicle2 = new Vehicle("OD02CD5678", "Honda", "City", 30);
            vehicle1.Accelerate(20);
            vehicle1.Brake(10);
            vehicle2.Accelerate(35);
            vehicle2.Brake(80);
            vehicle1.DisplayDetails();
            Console.WriteLine();
            vehicle2.DisplayDetails();

            // Exercise 4: Library Management
            Console.WriteLine("\n=== Exercise 4: Books ===");
            Book book1 = new Book(101, "The Alchemist", "Paulo Coelho");
            Book book2 = new Book(102, "1984", "George Orwell");
            Book book3 = new Book(103, "Wings of Fire", "A. P. J. Abdul Kalam");
            book1.BorrowBook();
            book2.BorrowBook();
            book1.ReturnBook();
            book1.DisplayDetails();
            Console.WriteLine();
            book2.DisplayDetails();
            Console.WriteLine();
            book3.DisplayDetails();

            // Exercise 5: Hotel Room Management
            Console.WriteLine("\n=== Exercise 5: Hotel Rooms ===");
            HotelRoom room1 = new HotelRoom(201, "Deluxe", 2500m);
            HotelRoom room2 = new HotelRoom(202, "Standard", 1800m);
            room1.CheckIn();
            Console.WriteLine($"Bill for 3 nights: {room1.CalculateBill(3):C}");
            room1.CheckOut();
            room2.CheckIn();
            room1.DisplayDetails();
            Console.WriteLine();
            room2.DisplayDetails();
        }
    }
}
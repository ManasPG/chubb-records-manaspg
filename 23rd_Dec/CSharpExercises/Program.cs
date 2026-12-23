
namespace CSharpExercises;

class Program
{
    static void Main(string[] args)
    {
        Console.WriteLine("C# Exercises Started!");

        // Exercise 1
        Student s1 = new Student();
        s1.StudentId = 101;
        s1.Name = "Manas";
        s1.Marks1 = 85;
        s1.Marks2 = 90;
        s1.Marks3 = 95;

        s1.DisplayDetails();

        // Exercise 2
        Rectangle r1 = new Rectangle();
        r1.Length = 10;
        r1.Width = 5;

        Console.WriteLine("Area: " + r1.CalculateArea());
        Console.WriteLine("Perimeter: " + r1.CalculatePerimeter());

        // Exercise 3
        Vehicle v1 = new Vehicle();
        v1.RegistrationNumber = "OD02AB1234";
        v1.Brand = "Toyota";
        v1.Model = "Fortuner";
        v1.Speed = 50;

        v1.Accelerate(20);
        v1.Brake(10);
        v1.DisplayDetails();

        // Exercise 4
        Book b1 = new Book();
        b1.BookId = 1;
        b1.Title = "C# Programming";
        b1.Author = "John";
        b1.IsAvailable = true;

        b1.BorrowBook();
        b1.DisplayDetails();

        // Exercise 5
        HotelRoom h1 = new HotelRoom();
        h1.RoomNumber = 101;
        h1.RoomType = "Deluxe";
        h1.PricePerNight = 2500;
        h1.IsOccupied = false;

        h1.CheckIn();
        Console.WriteLine("Bill: " + h1.CalculateBill(3));
        h1.DisplayDetails();
    }
}

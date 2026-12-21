namespace CSharpExercises
{
    public class Vehicle
    {
        public string RegistrationNumber;
        public string Brand;
        public string Model;
        public int Speed;

        public Vehicle(string registrationNumber, string brand, string model, int speed = 0)
        {
            RegistrationNumber = registrationNumber;
            Brand = brand;
            Model = model;
            Speed = Math.Max(0, speed);
        }

        public void Accelerate(int value)
        {
            if (value > 0)
                Speed += value;
        }

        public void Brake(int value)
        {
            if (value > 0)
                Speed = Math.Max(0, Speed - value);
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Registration: {RegistrationNumber}");
            Console.WriteLine($"Brand: {Brand}");
            Console.WriteLine($"Model: {Model}");
            Console.WriteLine($"Speed: {Speed} km/h");
        }
    }
}
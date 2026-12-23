public class Vehicle
{
    public string RegistrationNumber = string.Empty;
    public string Brand = string.Empty;
    public string Model = string.Empty;
    public int Speed;

    public void Accelerate(int value)
    {
        Speed += value;
    }

    public void Brake(int value)
    {
        Speed -= value;

        if (Speed < 0)
        {
            Speed = 0;
        }
    }

    public void DisplayDetails()
    {
        Console.WriteLine("Registration: " + RegistrationNumber);
        Console.WriteLine("Brand: " + Brand);
        Console.WriteLine("Model: " + Model);
        Console.WriteLine("Speed: " + Speed);
    }
}
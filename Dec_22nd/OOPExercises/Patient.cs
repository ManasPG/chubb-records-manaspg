namespace OOPExercises;

public class Patient
{
    private int _age;

    public Patient()
    {
    }

    public Patient(int patientId, string name, int age, int numberOfDays, decimal chargePerDay)
    {
        PatientId = patientId;
        Name = name;
        Age = age;
        NumberOfDays = numberOfDays;
        ChargePerDay = chargePerDay;
    }

    public int PatientId { get; set; }
    public string Name { get; set; } = string.Empty;

    public int Age
    {
        get => _age;
        set
        {
            if (value < 0 || value > 120)
            {
                throw new ArgumentOutOfRangeException(nameof(value), "Age must be between 0 and 120.");
            }

            _age = value;
        }
    }

    public int NumberOfDays { get; set; }
    public decimal ChargePerDay { get; set; }

    public decimal CalculateBill()
    {
        return NumberOfDays * ChargePerDay;
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"Patient ID: {PatientId}");
        Console.WriteLine($"Name: {Name}");
        Console.WriteLine($"Age: {Age}");
        Console.WriteLine($"Number of Days: {NumberOfDays}");
        Console.WriteLine($"Charge per Day: {ChargePerDay:C}");
        Console.WriteLine($"Total Bill: {CalculateBill():C}");
        Console.WriteLine();
    }
}

namespace OOPExercises;

public class Vehicle
{
    public Vehicle(string vehicleNumber, string brand, string model)
    {
        VehicleNumber = vehicleNumber;
        Brand = brand;
        Model = model;
    }

    public string VehicleNumber { get; }
    public string Brand { get; }
    public string Model { get; }

    public virtual void Start()
    {
        Console.WriteLine($"{Brand} {Model} ({VehicleNumber}) started.");
    }
}

public class Car : Vehicle
{
    public Car(string vehicleNumber, string brand, string model, int numberOfDoors)
        : base(vehicleNumber, brand, model)
    {
        NumberOfDoors = numberOfDoors;
    }

    public int NumberOfDoors { get; }

    public override void Start()
    {
        Console.WriteLine($"Car engine started: {Brand} {Model}, {NumberOfDoors} doors.");
    }
}

public class Bike : Vehicle
{
    public Bike(string vehicleNumber, string brand, string model, int engineCapacity)
        : base(vehicleNumber, brand, model)
    {
        EngineCapacity = engineCapacity;
    }

    public int EngineCapacity { get; }

    public override void Start()
    {
        Console.WriteLine($"Bike engine started: {Brand} {Model}, {EngineCapacity} cc.");
    }
}

public class Bus : Vehicle
{
    public Bus(string vehicleNumber, string brand, string model, int seatingCapacity)
        : base(vehicleNumber, brand, model)
    {
        SeatingCapacity = seatingCapacity;
    }

    public int SeatingCapacity { get; }

    public override void Start()
    {
        Console.WriteLine($"Bus engine started: {Brand} {Model}, {SeatingCapacity} seats.");
    }
}

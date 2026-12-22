namespace OOPExercises;

public class Program
{
    public static void Main()
    {
        Console.WriteLine("=== Exercise 1: Hospital Patient Management ===");
        RunPatientExercise();

        Console.WriteLine("=== Exercise 2: Warehouse Inventory ===");
        RunInventoryExercise();

        Console.WriteLine("=== Exercise 3: Transport Management ===");
        RunVehicleExercise();

        Console.WriteLine("=== Exercise 4: Shape Calculator ===");
        RunShapeExercise();

        Console.WriteLine("=== Exercise 5: File Storage System ===");
        RunFileStorageExercise();
    }

    private static void RunPatientExercise()
    {
        Patient patient1 = new Patient();
        patient1.PatientId = 1;
        patient1.Name = "Aarav";
        patient1.Age = 28;
        patient1.NumberOfDays = 3;
        patient1.ChargePerDay = 2500m;

        Patient patient2 = new Patient(2, "Meera", 45, 5, 1800m);
        Patient patient3 = new Patient(3, "Kabir", 65, 2, 3200m);

        patient1.DisplayDetails();
        patient2.DisplayDetails();
        patient3.DisplayDetails();

        try
        {
            patient3.Age = 121;
        }
        catch (ArgumentOutOfRangeException exception)
        {
            Console.WriteLine($"Invalid age rejected: {exception.ParamName} - {exception.Message}");
            Console.WriteLine();
        }
    }

    private static void RunInventoryExercise()
    {
        Inventory inventory = new Inventory(101, "Laptop");
        inventory.DisplayStock();
        inventory.AddStock(25);
        inventory.RemoveStock(5);
        inventory.RemoveStock(30);
        inventory.AddStock(-10);
        inventory.RemoveStock(0);
        inventory.DisplayStock();
        Console.WriteLine();
    }

    private static void RunVehicleExercise()
    {
        Vehicle[] vehicles =
        {
            new Car("CAR-101", "Toyota", "Camry", 4),
            new Bike("BIKE-202", "Yamaha", "MT-15", 155),
            new Bus("BUS-303", "Volvo", "9900", 52)
        };

        foreach (Vehicle vehicle in vehicles)
        {
            vehicle.Start();
        }

        Console.WriteLine();
    }

    private static void RunShapeExercise()
    {
        Shape[] shapes =
        {
            new Rectangle(10, 5),
            new Circle(7),
            new Square(6)
        };

        foreach (Shape shape in shapes)
        {
            Console.WriteLine($"{shape.GetType().Name}: Area = {shape.CalculateArea():F2}, Perimeter = {shape.CalculatePerimeter():F2}");
        }

        // A direct statement such as `Shape shape = new Shape();` does not compile
        // because Shape is abstract and contains abstract methods.
        Console.WriteLine();
    }

    private static void RunFileStorageExercise()
    {
        IFileStorage local = new LocalFileStorage();
        IFileStorage azure = new AzureFileStorage();
        IFileStorage aws = new AwsFileStorage();
        FileManager manager = new FileManager();

        manager.Upload(local, "local-report.txt");
        manager.Upload(azure, new[] { "azure-report.pdf", "azure-data.csv" });
        manager.Upload(aws, "aws-backup.zip");

        local.Delete("local-report.txt");
        azure.Delete("azure-report.pdf");
        aws.Delete("aws-backup.zip");
    }
}


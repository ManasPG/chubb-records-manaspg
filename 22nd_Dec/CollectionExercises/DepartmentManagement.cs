namespace CollectionExercises;

internal static class DepartmentManagement
{
    public static void Run()
    {
        Console.WriteLine("=== Exercise 3: Department Management ===");
        Dictionary<string, List<string>> departments = new Dictionary<string, List<string>>
        {
            { "IT", new List<string> { "Rahul", "Priya", "Arjun" } },
            { "HR", new List<string> { "Sneha", "Kiran" } },
            { "Finance", new List<string> { "Amit", "Neha" } }
        };

        departments["IT"].Add("Vikram");
        departments["HR"].Remove("Kiran");
        departments.Add("Marketing", new List<string> { "Ravi", "Pooja" });

        Console.WriteLine("IT employees:");
        foreach (string employee in departments["IT"])
        {
            Console.WriteLine(employee);
        }

        Console.WriteLine("Department employee counts:");
        foreach (KeyValuePair<string, List<string>> department in departments)
        {
            Console.WriteLine($"{department.Key}: {department.Value.Count}");
        }

        Console.WriteLine("All departments and employees:");
        foreach (KeyValuePair<string, List<string>> department in departments)
        {
            Console.WriteLine(department.Key);
            foreach (string employee in department.Value)
            {
                Console.WriteLine(employee);
            }
        }
    }
}

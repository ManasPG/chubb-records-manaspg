namespace CollectionExercises;

internal static class StudentNames
{
    public static void Run()
    {
        Console.WriteLine("=== Exercise 1: Student Names ===");
        List<string> students = new List<string> { "Rahul", "Priya", "Arjun", "Sneha", "Kiran" };

        students.Add("Amit");
        students.Add("Neha");
        students.Insert(2, "Vikram");
        students.Remove("Arjun");
        int priyaIndex = students.IndexOf("Priya");
        students[priyaIndex] = "Anjali";

        Console.WriteLine($"Sneha exists: {students.Contains("Sneha")}");
        students.Sort(StringComparer.Ordinal);
        Console.WriteLine("Students:");
        foreach (string student in students)
        {
            Console.WriteLine(student);
        }

        Console.WriteLine($"Total students: {students.Count}");
    }
}

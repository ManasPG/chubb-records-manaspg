using System;

namespace Collections_Exercise
{
    internal class Program
    {
        static void Main(string[] args)
        {
            bool exit = false;

            while (!exit)
            {
                Console.WriteLine("C# Collections - 23 December Exercises");
                Console.WriteLine("=========================================");
                Console.WriteLine("1. Inventory Management");
                Console.WriteLine("2. Department Management");
                Console.WriteLine("3. Technical Support System");
                Console.WriteLine("4. Training Registration System");
                Console.WriteLine("5. Run all exercises");
                Console.WriteLine("0. Exit");
                Console.Write("Choose an option: ");

                string choice = Console.ReadLine();
                Console.WriteLine();

                switch (choice)
                {
                    case "1":
                        new InventoryManager().RunExercise();
                        break;
                    case "2":
                        new DepartmentManager().RunExercise();
                        break;
                    case "3":
                        new SupportSystem().RunExercise();
                        break;
                    case "4":
                        new TrainingSystem().RunExercise();
                        break;
                    case "5":
                        new InventoryManager().RunExercise();
                        new DepartmentManager().RunExercise();
                        new SupportSystem().RunExercise();
                        new TrainingSystem().RunExercise();
                        break;
                    case "0":
                        exit = true;
                        Console.WriteLine("Exiting application.");
                        continue;
                    default:
                        Console.WriteLine("Invalid option. Please choose 0 to 5.");
                        break;
                }

                if (!exit)
                {
                    Console.WriteLine("\nPress Enter to return to the main menu...");
                    Console.ReadLine();
                }
            }
        }
    }
}

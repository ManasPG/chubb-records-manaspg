namespace CSharpExercises
{
    public class Student
    {
        public int StudentId;
        public string Name;
        public double Marks1, Marks2, Marks3;

        public Student(int studentId, string name, double marks1, double marks2, double marks3)
        {
            StudentId = studentId;
            Name = name;
            Marks1 = marks1;
            Marks2 = marks2;
            Marks3 = marks3;
        }

        public double CalculateTotal() => Marks1 + Marks2 + Marks3;

        public double CalculateAverage() => CalculateTotal() / 3.0;

        public void DisplayDetails()
        {
            Console.WriteLine($"Student ID: {StudentId}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Total: {CalculateTotal():F2}");
            Console.WriteLine($"Average: {CalculateAverage():F2}");
        }
    }
}
class Employee
{
    public Employee()
    {
    }

    public Employee(string name)
    {
        Name = name;
    }

    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

    public virtual void Work()
    {
        Console.WriteLine("Employee is working");
    }
}

class Developer : Employee
{
    public override void Work()
    {
        Console.WriteLine("Developer is writing code");
    }
}

class Manager : Employee
{
    public override void Work()
    {
        Console.WriteLine("Manager is managing the team");
    }
}

class Tester : Employee
{
    public override void Work()
    {
        Console.WriteLine("Tester is testing the application");
    }
}

































//class Employee
//{

//    public string Name { get; set; } = "Manas";

//    public Employee(string name)
//    {
//        Name = name;
//        Console.WriteLine("Employee constructor "+Name);
//    }




//    //public int Id { get; set; }

//    //public string Name { get; set; } = "";

//    //public decimal Salary { get; set; }

//    //public void DisplayDetails()
//    //{
//    //    Console.WriteLine($"ID: {Id}");
//    //    Console.WriteLine($"Name: {Name}");
//    //    Console.WriteLine($"Salary: {Salary}");
//    //}
//}
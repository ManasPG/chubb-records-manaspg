// Interface Implementation
interface INotification
{
    void Send(string message); // gmaps(lat,long)
}

class EmailNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine($"Email sent: {message}");
    }
}

class SmsNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine($"SMS sent: {message}");
    }
}

class WhatsAppNotification : INotification
{
    public void Send(string message)
    {
        Console.WriteLine($"WhatsApp sent: {message}");
    }
}





























//class Program
//{
//    public static void Main(string[] args)
//    {
//        Report report1 = new PdfReport();
//        report1.Title = "Employee Report";

//        report1.DisplayTitle();
//        report1.Generate();

//        Report report2 = new ExcelReport();
//        report2.Title = "Attendance Report";

//        report2.DisplayTitle();
//        report2.Generate();

//        Report report3 = new CsvReport();
//        report3.Title = "Inventory Report";

//        report3.DisplayTitle();
//        report3.Generate();
//    }
//}































//class Program
//{
//    public static void Main(string[] args)
//    {
//        Employee emp1 = new Developer();
//        Employee emp2 = new Manager();
//        Employee emp3 = new Tester();

//        emp1.Work();
//        emp2.Work();
//        emp3.Work();
//    }
//}
































////class Program
////{
////    public static void Main(string[] args)
////    {
////        Calculator calc = new Calculator();

////        Console.WriteLine(calc.Add(10, 20)); // Compile time -- Static Polymorphism

////        Console.WriteLine(calc.Add(10, 20, 30));

////        Console.WriteLine(calc.Add(10.5, 20.5));
////    }
////}


























//////using ConsoleApp;

//////class Program
//////{
//////    public static void Main(string[] args)
//////    {
//////        Developer dev = new Developer();

//////        dev.Id = 101;
//////        dev.Name = "Rahul";
//////        dev.Salary = 60000;
//////        dev.ProgrammingLanguage = "C#";

//////        dev.DisplayDetails();
//////        dev.WriteCode();

//////        Console.WriteLine();

//////        Manager mgr = new Manager();

//////        mgr.Id = 102;
//////        mgr.Name = "Priya";
//////        mgr.Salary = 90000;
//////        mgr.TeamSize = 10;

//////        mgr.DisplayDetails();
//////        mgr.ManageTeam();
//////    }
//////}
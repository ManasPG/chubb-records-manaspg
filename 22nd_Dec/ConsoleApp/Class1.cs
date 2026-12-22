using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp
{
    class Manager : Employee
    {
        public int TeamSize { get; set; }

        public void ManageTeam()
        {
            Console.WriteLine(
                $"{Name} manages {TeamSize} employees"
            );
        }
    }
}



































//using System;
//using System.Collections.Generic;
//using System.Text;
//namespace ConsoleApp;
//class Library
//{
//    private int availableBooks = 50; // Read only

//    public int AvailableBooks
//    {
//        get
//        {
//            return availableBooks;
//        }
//    }

//    public void AddBooks(int quantity)
//    {
//        if (quantity > 0)
//        {
//            availableBooks += quantity;
//        }
//        else
//        {
//            Console.WriteLine("Invalid quantity");
//        }
//    }

//    public void BorrowBooks(int quantity)
//    {
//        if (quantity > 0 && quantity <= availableBooks)
//        {
//            availableBooks -= quantity;
//        }
//        else
//        {
//            Console.WriteLine("Invalid quantity or insufficient books");
//        }
//    }
//}




////namespace ConsoleApp
////{
////    internal class Employee
////    {
////        private decimal salary;

////        public decimal Salary(decimal value)
////        {
////            get {
////                return salary;
////            }
////            set {
////                if (value >= 0) salary = value;
////                else Console.WriteLine("Invalid Salary");
////            }
////        }



////        //public Employee()
////        //{ 
////        //}

////        //public Employee(int id, string name,
////        //                string department, decimal salary)
////        //{
////        //    Id = id;
////        //    Name = name;
////        //    Department = department;
////        //    Salary = salary;

////        //    Console.WriteLine("Constructor executed");
////        //}
////        //public void DisplayDetails()
////        //{
////        //    Console.WriteLine($"ID: {Id}");
////        //    Console.WriteLine($"Name: {Name}");
////        //    Console.WriteLine($"Department: {Department}");
////        //    Console.WriteLine($"Salary: {Salary}");
////        //}
////    }
////}
using System;
using System.Collections.Generic;

namespace Collections_Exercise
{
    public class DepartmentManager
    {
        private readonly Dictionary<string, List<Employee>> departments;

        public DepartmentManager()
        {
            departments = new Dictionary<string, List<Employee>>();

            departments.Add("IT", new List<Employee>
            {
                new Employee(1, "Rahul", "Developer"),
                new Employee(2, "Priya", "Tester"),
                new Employee(3, "Arjun", "Developer")
            });

            departments.Add("HR", new List<Employee>
            {
                new Employee(4, "Sneha", "HR Executive"),
                new Employee(5, "Kiran", "Recruiter")
            });

            departments.Add("Operations", new List<Employee>
            {
                new Employee(6, "Amit", "Operations Executive"),
                new Employee(7, "Neha", "Operations Manager")
            });
        }

        public bool AddDepartment(string departmentName)
        {
            if (departments.ContainsKey(departmentName))
                return false;

            departments.Add(departmentName, new List<Employee>());
            return true;
        }

        public bool AddEmployee(string departmentName, Employee employee)
        {
            if (!departments.ContainsKey(departmentName))
                return false;

            foreach (Employee existing in departments[departmentName])
            {
                if (existing.Id == employee.Id)
                    return false;
            }

            departments[departmentName].Add(employee);
            return true;
        }

        public Employee SearchEmployeeById(int id)
        {
            foreach (KeyValuePair<string, List<Employee>> department in departments)
            {
                foreach (Employee employee in department.Value)
                {
                    if (employee.Id == id)
                        return employee;
                }
            }

            return null;
        }

        public bool TransferEmployee(int id, string fromDepartment, string toDepartment)
        {
            if (!departments.ContainsKey(fromDepartment) || !departments.ContainsKey(toDepartment))
                return false;

            foreach (Employee employee in departments[fromDepartment])
            {
                if (employee.Id == id)
                {
                    departments[fromDepartment].Remove(employee);
                    departments[toDepartment].Add(employee);
                    return true;
                }
            }

            return false;
        }

        public int GetTotalEmployeeCount()
        {
            int total = 0;

            foreach (KeyValuePair<string, List<Employee>> department in departments)
                total += department.Value.Count;

            return total;
        }

        public void DisplayDepartmentCounts()
        {
            Console.WriteLine("Department employee counts:");

            foreach (KeyValuePair<string, List<Employee>> department in departments)
                Console.WriteLine("  " + department.Key + ": " + department.Value.Count);
        }

        public string GetDepartmentWithHighestCount()
        {
            string highestDepartment = null;
            int highestCount = -1;

            foreach (KeyValuePair<string, List<Employee>> department in departments)
            {
                if (department.Value.Count > highestCount)
                {
                    highestCount = department.Value.Count;
                    highestDepartment = department.Key;
                }
            }

            return highestDepartment;
        }

        public void RunExercise()
        {
            Console.WriteLine("\n========== Exercise 2: Department Management ==========");

            Console.WriteLine("\n1. Add a new department:");
            Console.WriteLine(AddDepartment("Finance")
                ? "  Finance department added."
                : "  Finance department already exists.");

            Console.WriteLine("\n2. Add an employee to an existing department:");
            Console.WriteLine(AddEmployee("Finance", new Employee(8, "Vikram", "Accountant"))
                ? "  Vikram added to Finance."
                : "  Department missing or employee ID already exists.");

            Console.WriteLine("\n3. Search employee by ID 2:");
            Employee employee = SearchEmployeeById(2);
            Console.WriteLine(employee == null ? "  Employee not found." : "  " + employee);

            Console.WriteLine("\n4. Transfer employee ID 1 from IT to HR:");
            Console.WriteLine(TransferEmployee(1, "IT", "HR")
                ? "  Transfer completed."
                : "  Transfer failed. Check employee or department.");

            Console.WriteLine("\n5. Department employee counts:");
            DisplayDepartmentCounts();

            Console.WriteLine("\n6. Department with highest employee count:");
            Console.WriteLine("  " + GetDepartmentWithHighestCount());

            Console.WriteLine("\n7. Total number of employees:");
            Console.WriteLine("  " + GetTotalEmployeeCount());

            Console.WriteLine("\nCurrent departments:");
            foreach (KeyValuePair<string, List<Employee>> department in departments)
            {
                Console.WriteLine("  " + department.Key + ":");
                foreach (Employee member in department.Value)
                    Console.WriteLine("    " + member);
            }
        }
    }
}

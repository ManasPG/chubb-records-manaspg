using System;

namespace Collections_Exercise
{
    public class Employee
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Designation { get; set; }

        public Employee(int id, string name, string designation)
        {
            Id = id;
            Name = name;
            Designation = designation;
        }

        public override string ToString()
        {
            return string.Format("ID: {0}, Name: {1}, Designation: {2}",
                Id, Name, Designation);
        }
    }
}

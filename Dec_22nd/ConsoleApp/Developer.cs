using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp
{
    class Developer:Employee
    {

        public Developer(string name) : base(name)
        {
            Console.WriteLine("Developer constructor");
        }
        
        
        
        
        
        //public string ProgrammingLanguage { get; set; }=" ";

        //public void WriteCode()
        //{
        //    Console.WriteLine($"{Name} is writig {ProgrammingLanguage} code");
        //}

    }
}

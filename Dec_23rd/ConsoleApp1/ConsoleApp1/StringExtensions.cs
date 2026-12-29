using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    public static class StringExtensions
    {
        public static int WordCount(this string value)
        {
            return value.Split(' ',
                StringSplitOptions.RemoveEmptyEntries).Length;
        }
    }
}



// Number Extensions

using System;

public static class NumberExtensions
{
    public static bool IsEven(this int number)
    {
        return number % 2 == 0;
    }

    public static int Square(this int number)
    {
        return number * number;
    }

    public static bool IsPositive(this int number)
    {
        return number > 0;
    }
}

class Program
{
    public static void Main(string[] args)
    {
        int number = 10;

        Console.WriteLine("Even: " + number.IsEven());

        Console.WriteLine("Square: " + number.Square());

        Console.WriteLine("Positive: " + number.IsPositive());
    }
}
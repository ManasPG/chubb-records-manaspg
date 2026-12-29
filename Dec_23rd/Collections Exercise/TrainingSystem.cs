using System;
using System.Collections.Generic;

namespace Collections_Exercise
{
    public class TrainingSystem
    {
        private readonly Dictionary<string, HashSet<string>> courses;

        public TrainingSystem()
        {
            courses = new Dictionary<string, HashSet<string>>();

            HashSet<string> cSharp = new HashSet<string>();
            cSharp.Add("Rahul");
            cSharp.Add("Priya");
            cSharp.Add("Amit");
            courses.Add("C#", cSharp);

            HashSet<string> angular = new HashSet<string>();
            angular.Add("Priya");
            angular.Add("Sneha");
            angular.Add("Rahul");
            courses.Add("Angular", angular);

            HashSet<string> sql = new HashSet<string>();
            sql.Add("Amit");
            sql.Add("Kiran");
            sql.Add("Sneha");
            courses.Add("SQL", sql);
        }

        public bool RegisterParticipant(string courseName, string participantName)
        {
            if (!courses.ContainsKey(courseName))
                return false;

            return courses[courseName].Add(participantName);
        }

        public bool RemoveParticipant(string courseName, string participantName)
        {
            if (!courses.ContainsKey(courseName))
                return false;

            return courses[courseName].Remove(participantName);
        }

        public HashSet<string> GetUniqueParticipants()
        {
            HashSet<string> unique = new HashSet<string>();

            foreach (KeyValuePair<string, HashSet<string>> course in courses)
            {
                foreach (string participant in course.Value)
                    unique.Add(participant);
            }

            return unique;
        }

        public HashSet<string> GetParticipantsInBoth(string firstCourse, string secondCourse)
        {
            HashSet<string> result = new HashSet<string>();

            if (!courses.ContainsKey(firstCourse) || !courses.ContainsKey(secondCourse))
                return result;

            foreach (string participant in courses[firstCourse])
            {
                if (courses[secondCourse].Contains(participant))
                    result.Add(participant);
            }

            return result;
        }

        public HashSet<string> GetParticipantsInAllCourses()
        {
            HashSet<string> result = GetUniqueParticipants();

            foreach (KeyValuePair<string, HashSet<string>> course in courses)
            {
                HashSet<string> common = new HashSet<string>();

                foreach (string participant in result)
                {
                    if (course.Value.Contains(participant))
                        common.Add(participant);
                }

                result = common;
            }

            return result;
        }

        public void DisplayHashSet(string title, HashSet<string> values)
        {
            Console.WriteLine(title);

            if (values.Count == 0)
            {
                Console.WriteLine("  None");
                return;
            }

            foreach (string value in values)
                Console.WriteLine("  " + value);
        }

        public void RunExercise()
        {
            Console.WriteLine("\n========== Exercise 4: Training Registration System ==========");

            Console.WriteLine("\n1-2. Register and prevent duplicate registrations:");
            Console.WriteLine(RegisterParticipant("C#", "Neha")
                ? "  Neha registered for C#."
                : "  Neha is already registered or course does not exist.");

            Console.WriteLine(RegisterParticipant("C#", "Neha")
                ? "  Neha registered again."
                : "  Duplicate registration for Neha in C# prevented.");

            Console.WriteLine("\n3. Remove a participant:");
            Console.WriteLine(RemoveParticipant("SQL", "Kiran")
                ? "  Kiran removed from SQL."
                : "  Kiran was not registered or course does not exist.");

            Console.WriteLine("\n4. Display all unique participants:");
            HashSet<string> unique = GetUniqueParticipants();
            DisplayHashSet("  ", unique);

            Console.WriteLine("\n5. Participants attending both C# and Angular:");
            DisplayHashSet("  ", GetParticipantsInBoth("C#", "Angular"));

            Console.WriteLine("\n6. Participants attending all three courses:");
            DisplayHashSet("  ", GetParticipantsInAllCourses());

            Console.WriteLine("\n7. Course-wise participant count:");
            foreach (KeyValuePair<string, HashSet<string>> course in courses)
                Console.WriteLine("  " + course.Key + ": " + course.Value.Count);

            Console.WriteLine("\n8. Total number of unique participants:");
            Console.WriteLine("  " + GetUniqueParticipants().Count);
        }
    }
}

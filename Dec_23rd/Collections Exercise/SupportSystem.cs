using System;
using System.Collections.Generic;

namespace Collections_Exercise
{
    public class SupportSystem
    {
        private readonly Queue<Ticket> pendingTickets = new Queue<Ticket>();
        private readonly Stack<Ticket> resolvedTickets = new Stack<Ticket>();

        public SupportSystem()
        {
            pendingTickets.Enqueue(new Ticket(101, "Password reset", "Pending"));
            pendingTickets.Enqueue(new Ticket(102, "Network issue", "Pending"));
            pendingTickets.Enqueue(new Ticket(103, "Software installation", "Pending"));
            pendingTickets.Enqueue(new Ticket(104, "Printer issue", "Pending"));
            pendingTickets.Enqueue(new Ticket(105, "Email configuration", "Pending"));
        }

        public void AddTicket(Ticket ticket)
        {
            pendingTickets.Enqueue(ticket);
        }

        public Ticket ProcessNextTicket()
        {
            if (pendingTickets.Count == 0)
                return null;

            Ticket ticket = pendingTickets.Dequeue();
            ticket.Status = "Resolved";
            resolvedTickets.Push(ticket);
            return ticket;
        }

        public Ticket PeekMostRecentlyResolved()
        {
            if (resolvedTickets.Count == 0)
                return null;

            return resolvedTickets.Peek();
        }

        public Ticket ReopenMostRecentlyResolved()
        {
            if (resolvedTickets.Count == 0)
                return null;

            Ticket ticket = resolvedTickets.Pop();
            ticket.Status = "Pending";
            pendingTickets.Enqueue(ticket);
            return ticket;
        }

        public int PendingCount
        {
            get { return pendingTickets.Count; }
        }

        public int ResolvedCount
        {
            get { return resolvedTickets.Count; }
        }

        public void DisplayPendingTickets()
        {
            Console.WriteLine("Pending tickets:");

            if (pendingTickets.Count == 0)
            {
                Console.WriteLine("  No pending tickets.");
                return;
            }

            foreach (Ticket ticket in pendingTickets)
                Console.WriteLine("  " + ticket);
        }

        public void RunExercise()
        {
            Console.WriteLine("\n========== Exercise 3: Technical Support System ==========");

            Console.WriteLine("\n1. Add new ticket:");
            AddTicket(new Ticket(106, "Application crash", "Pending"));
            Console.WriteLine("  Ticket 106 added to the queue.");

            Console.WriteLine("\n2-4. Process tickets in FIFO order and move them to resolved stack:");
            for (int i = 0; i < 3; i++)
            {
                Ticket processed = ProcessNextTicket();
                Console.WriteLine(processed == null
                    ? "  No pending ticket."
                    : "  Processed: " + processed);
            }

            Console.WriteLine("\n5. Display pending tickets:");
            DisplayPendingTickets();

            Console.WriteLine("\n6. Most recently resolved ticket:");
            Ticket recent = PeekMostRecentlyResolved();
            Console.WriteLine(recent == null ? "  No resolved tickets." : "  " + recent);

            Console.WriteLine("\n7. Reopen most recently resolved ticket:");
            Ticket reopened = ReopenMostRecentlyResolved();
            Console.WriteLine(reopened == null
                ? "  No resolved ticket to reopen."
                : "  Reopened: " + reopened);

            Console.WriteLine("\n8. Pending and resolved counts:");
            Console.WriteLine("  Pending: " + PendingCount);
            Console.WriteLine("  Resolved: " + ResolvedCount);

            Console.WriteLine("\nPending tickets after reopening:");
            DisplayPendingTickets();
        }
    }
}

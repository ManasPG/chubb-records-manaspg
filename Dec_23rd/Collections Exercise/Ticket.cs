namespace Collections_Exercise
{
    public class Ticket
    {
        public int TicketId { get; set; }
        public string Description { get; set; }
        public string Status { get; set; }

        public Ticket(int ticketId, string description, string status)
        {
            TicketId = ticketId;
            Description = description;
            Status = status;
        }

        public override string ToString()
        {
            return string.Format("ID: {0}, Description: {1}, Status: {2}",
                TicketId, Description, Status);
        }
    }
}

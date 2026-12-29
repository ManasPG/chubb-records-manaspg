namespace CSharpExercises
{
    public class HotelRoom
    {
        public int RoomNumber;
        public string RoomType;
        public decimal PricePerNight;
        public bool IsOccupied;

        public HotelRoom(int roomNumber, string roomType, decimal pricePerNight, bool isOccupied = false)
        {
            RoomNumber = roomNumber;
            RoomType = roomType;
            PricePerNight = pricePerNight;
            IsOccupied = isOccupied;
        }

        public void CheckIn()
        {
            if (!IsOccupied)
            {
                IsOccupied = true;
                Console.WriteLine($"Checked in to room {RoomNumber}.");
            }
            else
            {
                Console.WriteLine($"Room {RoomNumber} is already occupied.");
            }
        }

        public void CheckOut()
        {
            IsOccupied = false;
            Console.WriteLine($"Checked out of room {RoomNumber}.");
        }

        public decimal CalculateBill(int nights)
        {
            if (nights < 0)
                throw new ArgumentOutOfRangeException(nameof(nights), "Nights cannot be negative.");

            return PricePerNight * nights;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Room Number: {RoomNumber}");
            Console.WriteLine($"Room Type: {RoomType}");
            Console.WriteLine($"Price per Night: {PricePerNight:C}");
            Console.WriteLine($"Occupied: {(IsOccupied ? "Yes" : "No")}");
        }
    }
}
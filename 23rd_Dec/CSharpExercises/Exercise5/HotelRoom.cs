public class HotelRoom
{
    public int RoomNumber;
    public string RoomType = string.Empty;
    public double PricePerNight;
    public bool IsOccupied;

    public void CheckIn()
    {
        if (!IsOccupied)
        {
            IsOccupied = true;
            Console.WriteLine("Check-in successful.");
        }
        else
        {
            Console.WriteLine("Room is already occupied.");
        }
    }

    public void CheckOut()
    {
        IsOccupied = false;
        Console.WriteLine("Check-out successful.");
    }

    public double CalculateBill(int nights)
    {
        return PricePerNight * nights;
    }

    public void DisplayDetails()
    {
        Console.WriteLine("Room Number: " + RoomNumber);
        Console.WriteLine("Room Type: " + RoomType);
        Console.WriteLine("Price Per Night: " + PricePerNight);
        Console.WriteLine("Occupied: " + IsOccupied);
    }
}

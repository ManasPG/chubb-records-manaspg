namespace OOPExercises;

public class Inventory
{
    private int _availableQuantity;

    public Inventory(int itemId, string itemName)
    {
        ItemId = itemId;
        ItemName = itemName;
        _availableQuantity = 0;
    }

    public int ItemId { get; }
    public string ItemName { get; }
    public int AvailableQuantity => _availableQuantity;

    public void AddStock(int quantity)
    {
        if (quantity <= 0)
        {
            Console.WriteLine("Reject: AddStock requires a quantity greater than zero.");
            return;
        }

        _availableQuantity += quantity;
        Console.WriteLine($"Added {quantity} units. Available: {_availableQuantity}");
    }

    public void RemoveStock(int quantity)
    {
        if (quantity <= 0)
        {
            Console.WriteLine("Reject: RemoveStock requires a quantity greater than zero.");
            return;
        }

        if (quantity > _availableQuantity)
        {
            Console.WriteLine($"Reject: cannot remove {quantity} units; only {_availableQuantity} units are available.");
            return;
        }

        _availableQuantity -= quantity;
        Console.WriteLine($"Removed {quantity} units. Available: {_availableQuantity}");
    }

    public void DisplayStock()
    {
        Console.WriteLine($"Item ID: {ItemId}, Name: {ItemName}, Available Quantity: {_availableQuantity}");
    }
}

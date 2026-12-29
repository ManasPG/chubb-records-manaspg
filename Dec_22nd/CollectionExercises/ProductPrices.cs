namespace CollectionExercises;

internal static class ProductPrices
{
    public static void Run()
    {
        Console.WriteLine("=== Exercise 2: Product Prices ===");
        Dictionary<string, int> products = new Dictionary<string, int>
        {
            { "Laptop", 55000 },
            { "Mouse", 800 },
            { "Keyboard", 1500 },
            { "Monitor", 12000 },
            { "Headphones", 2500 }
        };

        products.Add("Webcam", 3000);
        products["Laptop"] = 52000;
        products.Remove("Mouse");

        Console.WriteLine($"Monitor price: {products["Monitor"]}");
        Console.WriteLine($"Printer exists: {products.ContainsKey("Printer")}");
        bool keyboardAdded = products.TryAdd("Keyboard", 2000);
        Console.WriteLine($"Duplicate Keyboard added: {keyboardAdded}");

        if (products.TryGetValue("Printer", out int printerPrice))
        {
            Console.WriteLine($"Printer price: {printerPrice}");
        }
        else
        {
            Console.WriteLine("Printer price: not found");
        }

        Console.WriteLine("Products:");
        foreach (KeyValuePair<string, int> product in products)
        {
            Console.WriteLine($"{product.Key}: {product.Value}");
        }

        Console.WriteLine($"Total products: {products.Count}");
    }
}

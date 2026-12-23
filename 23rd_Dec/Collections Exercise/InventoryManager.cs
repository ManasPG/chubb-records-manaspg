using System;
using System.Collections.Generic;

namespace Collections_Exercise
{
    public class InventoryManager
    {
        private readonly List<Product> products = new List<Product>();

        public InventoryManager()
        {
            products.Add(new Product(101, "Laptop", 55000, 10));
            products.Add(new Product(102, "Mouse", 800, 25));
            products.Add(new Product(103, "Keyboard", 1500, 15));
            products.Add(new Product(104, "Monitor", 12000, 3));
            products.Add(new Product(105, "Webcam", 3000, 2));
        }

        public bool AddProduct(Product product)
        {
            if (SearchById(product.Id) != null)
                return false;

            products.Add(product);
            return true;
        }

        public Product SearchById(int id)
        {
            foreach (Product product in products)
            {
                if (product.Id == id)
                    return product;
            }

            return null;
        }

        public bool UpdateQuantity(int id, int newQuantity)
        {
            Product product = SearchById(id);
            if (product == null)
                return false;

            product.Quantity = newQuantity;
            return true;
        }

        public bool RemoveById(int id)
        {
            Product product = SearchById(id);
            if (product == null)
                return false;

            return products.Remove(product);
        }

        public void DisplayAll()
        {
            Console.WriteLine("Inventory:");
            foreach (Product product in products)
                Console.WriteLine("  " + product);
        }

        public void DisplayLowQuantityProducts()
        {
            Console.WriteLine("Products with quantity below 5:");
            bool found = false;

            foreach (Product product in products)
            {
                if (product.Quantity < 5)
                {
                    Console.WriteLine("  " + product);
                    found = true;
                }
            }

            if (!found)
                Console.WriteLine("  No products found.");
        }

        public decimal CalculateTotalInventoryValue()
        {
            decimal total = 0;

            foreach (Product product in products)
                total += product.Price * product.Quantity;

            return total;
        }

        public Product GetMostExpensiveProduct()
        {
            if (products.Count == 0)
                return null;

            Product mostExpensive = products[0];

            foreach (Product product in products)
            {
                if (product.Price > mostExpensive.Price)
                    mostExpensive = product;
            }

            return mostExpensive;
        }

        public void RunExercise()
        {
            Console.WriteLine("\n========== Exercise 1: Inventory Management ==========");
            DisplayAll();

            Console.WriteLine("\n1. Add a new product:");
            if (AddProduct(new Product(106, "Headphones", 2500, 8)))
                Console.WriteLine("  Product 106 added successfully.");

            if (!AddProduct(new Product(101, "Duplicate Laptop", 60000, 1)))
                Console.WriteLine("  Duplicate ID 101 rejected.");

            Console.WriteLine("\n2. Search for product ID 103:");
            Product found = SearchById(103);
            Console.WriteLine(found == null ? "  Product not found." : "  " + found);

            Console.WriteLine("\n3. Update quantity for product ID 105:");
            Console.WriteLine(UpdateQuantity(105, 7)
                ? "  Quantity updated successfully."
                : "  Product not found.");

            Console.WriteLine("\n4. Remove product ID 102:");
            Console.WriteLine(RemoveById(102)
                ? "  Product removed successfully."
                : "  Product not found.");

            Console.WriteLine("\n5. Low-quantity products:");
            DisplayLowQuantityProducts();

            Console.WriteLine("\n6. Total inventory value:");
            Console.WriteLine("  " + CalculateTotalInventoryValue().ToString("C"));

            Console.WriteLine("\n7. Most expensive product:");
            Product expensive = GetMostExpensiveProduct();
            Console.WriteLine(expensive == null ? "  Inventory is empty." : "  " + expensive);

            Console.WriteLine("\nFinal inventory:");
            DisplayAll();
        }
    }
}

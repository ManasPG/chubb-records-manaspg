using System;

namespace Collections_Exercise
{
	public class Product
	{
		public int Id { get; set; }
		public string Name { get; set; }
		public decimal Price { get; set; }
		public int Quantity { get; set; }

		public Product(int id, string name, decimal price, int quantity)
		{
			Id = id;
			Name = name;
			Price = price;
			Quantity = quantity;
		}

		public override string ToString()
		{
			return string.Format("ID: {0}, Name: {1}, Price: {2}, Quantity: {3}",
				Id, Name, Price, Quantity);
		}
	}
}

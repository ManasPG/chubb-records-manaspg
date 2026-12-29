using System;
using System.Data;
using Microsoft.Data.SqlClient;

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        Console.Write("Enter product name: ");

        string name = Console.ReadLine()!;

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        string query =
            "SELECT * FROM Products WHERE Name = @Name";

        using SqlCommand command =
            new SqlCommand(query, connection);

        command.Parameters.Add("@Name", SqlDbType.NVarChar, 100).Value = name;

        using SqlDataReader reader =
            command.ExecuteReader();

        if (!reader.HasRows)
        {
            Console.WriteLine("No products found");
        }

        while (reader.Read())
        {
            Console.WriteLine(
                $"{reader["Name"]} - {reader["Price"]}"
            );
        }
    }
}



// Dapper

using System;
using Dapper;
using Microsoft.Data.SqlClient;

class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
    public int Quantity { get; set; }
}

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        // 1. CREATE


        /// ADO.NET - Legacy -- 2005 -- 
        /// DAPPER
        /// ENTITY FRAMEWORK CORE -- so many unnecessary joins and gets un data

        string insertQuery = @"INSERT INTO Products (Name, Price, Quantity)
                               OUTPUT INSERTED.Id
                               VALUES (@Name, @Price, @Quantity)";

        int id = connection.QuerySingle<int>(insertQuery, new
        {
            Name = "Webcam",
            Price = 3000,
            Quantity = 10
        });

        Console.WriteLine("Product created with ID: " + id);

        // 2. READ ALL

        var products = connection.Query<Product>("SELECT * FROM Products ORDER BY Id");

        Console.WriteLine("\nAll Products:");

        foreach (var product in products)
        {
            Console.WriteLine(
                $"{product.Id} - {product.Name} - {product.Price} - {product.Quantity}");
        }

        // 3. UPDATE

        int updated = connection.Execute(
            "UPDATE Products SET Price = @Price WHERE Id = @Id",
            new { Price = 3500, Id = id });

        Console.WriteLine("\nRows updated: " + updated);

        // 4. READ BY ID

        var item = connection.QuerySingleOrDefault<Product>(
            "SELECT * FROM Products WHERE Id = @Id",
            new { Id = id });

        if (item != null)
        {
            Console.WriteLine($"{item.Name} - {item.Price}");
        }

        // 5. DELETE

        int deleted = connection.Execute(
            "DELETE FROM Products WHERE Id = @Id",
            new { Id = id });

        Console.WriteLine("\nRows deleted: " + deleted);
    }
}


// Async Code Execution

using System;
using System.Threading.Tasks;
using Dapper;
using Microsoft.Data.SqlClient;

class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
    public int Quantity { get; set; }
}

class Program
{
    public static async Task Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection =
            new SqlConnection(connectionString);

        await connection.OpenAsync();

        Console.WriteLine("Connected successfully");

        // Insert asynchronously

        int rows = await connection.ExecuteAsync(
            "INSERT INTO Products (Name, Price, Quantity) VALUES (@Name, @Price, @Quantity)",
            new
            {
                Name = "USB Cable",
                Price = 500,
                Quantity = 10
            });

        Console.WriteLine("Rows inserted: " + rows);

        // Read asynchronously

        var products = await connection.QueryAsync<Product>(
            "SELECT * FROM Products ORDER BY Id");

        foreach (var product in products)
        {
            Console.WriteLine(
                $"{product.Id} - {product.Name} - {product.Price}");
        }

        Console.WriteLine("Execution completed");
    }
}

// Transaction Management

[HttpPost("enroll/{id}")]
public async Task<IActionResult> Enroll(int id, string courseName)
{
    await using var transaction =
        await _context.Database.BeginTransactionAsync();

    try
    {
        // Operation 1: Create course
        Course course = new Course
        {
            Name = courseName
        };

        _context.Courses.Add(course);
        await _context.SaveChangesAsync();

        // Operation 2: Find student
        var student = await _context.Student.FindAsync(id);

        if (student == null)
        {
            await transaction.RollbackAsync();

            return NotFound("Student not found. Course creation rolled back.");
        }

        student.CourseId = course.ID;

        await _context.SaveChangesAsync();

        // Both operations successful
        await transaction.CommitAsync();

        return Ok("Course created and student enrolled successfully.");
    }
    catch (Exception)
    {
        await transaction.RollbackAsync();

        return StatusCode(500, "Transaction failed.");
    }
}
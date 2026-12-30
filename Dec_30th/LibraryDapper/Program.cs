using Dapper;
using LibraryDapper;
using Microsoft.Data.SqlClient;

internal static class Program
{
    private const string ConnectionString =
        "Server=(localdb)\\MSSQLLocalDB;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

    private static async Task Main()
    {
        Console.WriteLine("Library Dapper Exercises");

        while (true)
        {
            Console.WriteLine("\n1 - Display all books");
            Console.WriteLine("2 - Read book by ID");
            Console.WriteLine("3 - Insert and update Computer Networks");
            Console.WriteLine("4 - Delete Computer Networks");
            Console.WriteLine("5 - Async operations: display books and add Nature Guide");
            Console.WriteLine("0 - Exit");
            Console.Write("Choose an exercise: ");

            if (!int.TryParse(Console.ReadLine(), out var choice))
            {
                Console.WriteLine("Invalid choice.");
                continue;
            }

            try
            {
                switch (choice)
                {
                    case 1: await ReadAllBooksAsync(); break;
                    case 2: await ReadBookByIdAsync(); break;
                    case 3: await InsertAndUpdateAsync(); break;
                    case 4: await DeleteBookAsync(); break;
                    case 5: await RunAsyncExercisesAsync(); break;
                    case 0: return;
                    default: Console.WriteLine("Invalid choice."); break;
                }
            }
            catch (Exception exception)
            {
                Console.WriteLine($"Error: {exception.Message}");
            }
        }
    }

    private static async Task ReadAllBooksAsync()
    {
        await using var connection = new SqlConnection(ConnectionString);
        var books = await connection.QueryAsync<Book>(
            "SELECT Id, Title, Category, AvailableCopies FROM Books");

        foreach (var book in books)
        {
            Console.WriteLine($"{book.Id} | {book.Title} | {book.Category} | Copies: {book.AvailableCopies}");
        }
    }

    private static async Task ReadBookByIdAsync()
    {
        Console.Write("Book ID: ");
        if (!int.TryParse(Console.ReadLine(), out var id))
        {
            Console.WriteLine("Invalid book ID.");
            return;
        }

        await using var connection = new SqlConnection(ConnectionString);
        var book = await connection.QuerySingleOrDefaultAsync<Book>(
            "SELECT Id, Title, Category, AvailableCopies FROM Books WHERE Id = @Id",
            new { Id = id });

        if (book is null)
        {
            Console.WriteLine($"No book found with ID {id}.");
            return;
        }

        Console.WriteLine($"{book.Id} | {book.Title} | {book.Category} | Copies: {book.AvailableCopies}");
    }

    private static async Task InsertAndUpdateAsync()
    {
        await using var connection = new SqlConnection(ConnectionString);

        var id = await connection.QuerySingleAsync<int>(@"
            INSERT INTO Books (Title, Category, AvailableCopies)
            OUTPUT INSERTED.Id
            VALUES (@Title, @Category, @AvailableCopies);",
            new { Title = "Computer Networks", Category = "Technology", AvailableCopies = 4 });

        Console.WriteLine($"Inserted Computer Networks. New ID: {id}");

        var affected = await connection.ExecuteAsync(
            "UPDATE Books SET AvailableCopies = @Copies WHERE Id = @Id",
            new { Copies = 9, Id = id });

        Console.WriteLine($"Updated available copies to 9. Rows affected: {affected}");
    }

    private static async Task DeleteBookAsync()
    {
        await using var connection = new SqlConnection(ConnectionString);

        var id = await connection.QuerySingleOrDefaultAsync<int?>(
            "SELECT TOP (1) Id FROM Books WHERE Title = @Title ORDER BY Id DESC",
            new { Title = "Computer Networks" });

        if (id is null)
        {
            Console.WriteLine("Computer Networks was not found.");
            return;
        }

        var affected = await connection.ExecuteAsync(
            "DELETE FROM Books WHERE Id = @Id",
            new { Id = id.Value });

        Console.WriteLine($"Deleted Computer Networks (ID {id.Value}). Rows affected: {affected}");
    }

    private static async Task RunAsyncExercisesAsync()
    {
        await using var connection = new SqlConnection(ConnectionString);
        await connection.OpenAsync();

        var books = await connection.QueryAsync<Book>(
            "SELECT Id, Title, Category, AvailableCopies FROM Books");

        Console.WriteLine("All books:");
        foreach (var book in books)
        {
            Console.WriteLine($"{book.Id} | {book.Title} | {book.Category} | Copies: {book.AvailableCopies}");
        }

        var affected = await connection.ExecuteAsync(@"
            INSERT INTO Books (Title, Category, AvailableCopies)
            VALUES (@Title, @Category, @AvailableCopies);",
            new { Title = "Nature Guide", Category = "Science", AvailableCopies = 3 });

        Console.WriteLine($"Added Nature Guide asynchronously. Rows affected: {affected}");
    }
}

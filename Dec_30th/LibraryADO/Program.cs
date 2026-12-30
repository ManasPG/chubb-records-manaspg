using Microsoft.Data.SqlClient;

namespace LibraryADO;

internal static class Program
{
    private const string ConnectionString =
        "Server=(localdb)\\MSSQLLocalDB;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

    private static void Main()
    {
        Console.WriteLine("Library ADO.NET Exercises");

        while (true)
        {
            Console.WriteLine("\n1 - Display all books");
            Console.WriteLine("2 - Filter books by category");
            Console.WriteLine("3 - Insert Data Structures");
            Console.WriteLine("4 - Update and delete Data Structures");
            Console.WriteLine("5 - Count books");
            Console.WriteLine("6 - Borrow book ID 1 (transaction)");
            Console.WriteLine("7 - Repeat loan L003 (test rollback)");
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
                    case 1: ReadAllBooks(); break;
                    case 2: FilterByCategory(); break;
                    case 3: InsertBook(); break;
                    case 4: UpdateAndDeleteBook(); break;
                    case 5: CountBooks(); break;
                    case 6: BorrowBook(commitDuplicateTest: false); break;
                    case 7: BorrowBook(commitDuplicateTest: true); break;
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

    private static void ReadAllBooks()
    {
        using var connection = new SqlConnection(ConnectionString);
        using var command = connection.CreateCommand();
        command.CommandText = "SELECT Id, Title, Category, AvailableCopies FROM Books";

        connection.Open();
        using var reader = command.ExecuteReader();

        while (reader.Read())
        {
            Console.WriteLine($"{reader.GetInt32(0)} | {reader.GetString(1)} | {reader.GetString(2)} | Copies: {reader.GetInt32(3)}");
        }

        connection.Close();
    }

    private static void FilterByCategory()
    {
        Console.Write("Category: ");
        var category = Console.ReadLine() ?? string.Empty;

        using var connection = new SqlConnection(ConnectionString);
        using var command = connection.CreateCommand();
        command.CommandText = "SELECT Id, Title, Category, AvailableCopies FROM Books WHERE Category = @Category";
        command.Parameters.AddWithValue("@Category", category);

        connection.Open();
        using var reader = command.ExecuteReader();

        var found = false;
        while (reader.Read())
        {
            found = true;
            Console.WriteLine($"{reader.GetInt32(0)} | {reader.GetString(1)} | Copies: {reader.GetInt32(3)}");
        }

        if (!found)
        {
            Console.WriteLine("No matching books found.");
        }

        connection.Close();
    }

    private static void InsertBook()
    {
        using var connection = new SqlConnection(ConnectionString);
        using var command = connection.CreateCommand();
        command.CommandText = @"INSERT INTO Books (Title, Category, AvailableCopies)
                                VALUES (@Title, @Category, @AvailableCopies)";
        command.Parameters.AddWithValue("@Title", "Data Structures");
        command.Parameters.AddWithValue("@Category", "Technology");
        command.Parameters.AddWithValue("@AvailableCopies", 5);

        connection.Open();
        var affected = command.ExecuteNonQuery();
        connection.Close();

        Console.WriteLine($"Inserted Data Structures. Rows affected: {affected}");
    }

    private static void UpdateAndDeleteBook()
    {
        using var connection = new SqlConnection(ConnectionString);
        connection.Open();

        using (var updateCommand = connection.CreateCommand())
        {
            updateCommand.CommandText = @"UPDATE Books SET AvailableCopies = @Copies
                                          WHERE Title = @Title AND Id =
                                          (SELECT MAX(Id) FROM Books WHERE Title = @Title)";
            updateCommand.Parameters.AddWithValue("@Copies", 7);
            updateCommand.Parameters.AddWithValue("@Title", "Data Structures");

            var affected = updateCommand.ExecuteNonQuery();
            Console.WriteLine($"Updated Data Structures to 7 copies. Rows affected: {affected}");
        }

        using (var deleteCommand = connection.CreateCommand())
        {
            deleteCommand.CommandText = @"DELETE FROM Books
                                          WHERE Title = @Title AND Id =
                                          (SELECT MAX(Id) FROM Books WHERE Title = @Title)";
            deleteCommand.Parameters.AddWithValue("@Title", "Data Structures");

            var affected = deleteCommand.ExecuteNonQuery();
            Console.WriteLine($"Deleted Data Structures. Rows affected: {affected}");
        }

        connection.Close();
    }

    private static void CountBooks()
    {
        using var connection = new SqlConnection(ConnectionString);
        using var command = connection.CreateCommand();
        command.CommandText = "SELECT COUNT(*) FROM Books";

        connection.Open();
        var count = (int)(command.ExecuteScalar() ?? 0);
        connection.Close();

        Console.WriteLine($"Total books: {count}");
    }

    private static void BorrowBook(bool commitDuplicateTest)
    {
        using var connection = new SqlConnection(ConnectionString);
        connection.Open();

        using var transaction = connection.BeginTransaction();

        try
        {
            using (var stockCommand = connection.CreateCommand())
            {
                stockCommand.Transaction = transaction;
                stockCommand.CommandText = "SELECT AvailableCopies FROM Books WHERE Id = @BookId";
                stockCommand.Parameters.AddWithValue("@BookId", 1);

                var stock = (int?)stockCommand.ExecuteScalar();
                if (stock is null)
                {
                    Console.WriteLine("Book ID 1 does not exist.");
                    transaction.Rollback();
                    return;
                }

                if (stock.Value <= 0)
                {
                    Console.WriteLine("Borrowing not allowed: no copies are available.");
                    transaction.Rollback();
                    return;
                }
            }

            using (var updateCommand = connection.CreateCommand())
            {
                updateCommand.Transaction = transaction;
                updateCommand.CommandText = "UPDATE Books SET AvailableCopies = AvailableCopies - 1 WHERE Id = @BookId AND AvailableCopies > 0";
                updateCommand.Parameters.AddWithValue("@BookId", 1);

                var affected = updateCommand.ExecuteNonQuery();
                if (affected != 1)
                {
                    throw new InvalidOperationException("The available stock could not be updated.");
                }
            }

            using (var loanCommand = connection.CreateCommand())
            {
                loanCommand.Transaction = transaction;
                loanCommand.CommandText = "INSERT INTO BookLoans (LoanCode, BookId, Borrower) VALUES (@LoanCode, @BookId, @Borrower)";
                loanCommand.Parameters.AddWithValue("@LoanCode", "L003");
                loanCommand.Parameters.AddWithValue("@BookId", 1);
                loanCommand.Parameters.AddWithValue("@Borrower", "Anil");

                loanCommand.ExecuteNonQuery();
            }

            if (!commitDuplicateTest)
            {
                transaction.Commit();
                Console.WriteLine("Loan L003 committed successfully.");
            }
            else
            {
                Console.WriteLine("Forcing the duplicate L003 primary-key error...");
                transaction.Commit();
                Console.WriteLine("Unexpected: L003 was not already present.");
            }
        }
        catch (SqlException exception) when (exception.Number == 2627 || exception.Number == 2601)
        {
            transaction.Rollback();
            Console.WriteLine($"Primary key error. Transaction rolled back. Stock unchanged. ({exception.Message})");
        }
        catch
        {
            transaction.Rollback();
            throw;
        }
        finally
        {
            connection.Close();
        }
    }
}

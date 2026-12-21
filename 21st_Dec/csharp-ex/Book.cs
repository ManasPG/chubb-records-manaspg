namespace CSharpExercises
{
    public class Book
    {
        public int BookId;
        public string Title;
        public string Author;
        public bool IsAvailable;

        public Book(int bookId, string title, string author, bool isAvailable = true)
        {
            BookId = bookId;
            Title = title;
            Author = author;
            IsAvailable = isAvailable;
        }

        public void BorrowBook()
        {
            if (IsAvailable)
            {
                IsAvailable = false;
                Console.WriteLine($"'{Title}' has been borrowed.");
            }
            else
            {
                Console.WriteLine($"'{Title}' is already borrowed.");
            }
        }

        public void ReturnBook()
        {
            IsAvailable = true;
            Console.WriteLine($"'{Title}' has been returned.");
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Book ID: {BookId}");
            Console.WriteLine($"Title: {Title}");
            Console.WriteLine($"Author: {Author}");
            Console.WriteLine($"Available: {(IsAvailable ? "Yes" : "No")}");
        }
    }
}
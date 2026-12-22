namespace OOPExercises;

public interface IFileStorage
{
    void Save(string fileName);
    void Delete(string fileName);
}

public class LocalFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"Saved '{fileName}' to local storage.");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine($"Deleted '{fileName}' from local storage.");
    }
}

public class AzureFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"Saved '{fileName}' to Azure storage.");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine($"Deleted '{fileName}' from Azure storage.");
    }
}

public class AwsFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"Saved '{fileName}' to AWS storage.");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine($"Deleted '{fileName}' from AWS storage.");
    }
}

public class FileManager
{
    public void Upload(IFileStorage storage, string fileName)
    {
        storage.Save(fileName);
    }

    public void Upload(IFileStorage storage, string[] fileNames)
    {
        foreach (string fileName in fileNames)
        {
            storage.Save(fileName);
        }
    }
}

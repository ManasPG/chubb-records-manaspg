namespace OOPExercises;

public abstract class Shape
{
    public abstract double CalculateArea();
    public abstract double CalculatePerimeter();

    // Shape is abstract, so it cannot be instantiated directly.
}

public class Rectangle : Shape
{
    public Rectangle(double length, double width)
    {
        Length = length;
        Width = width;
    }

    public double Length { get; }
    public double Width { get; }

    public override double CalculateArea() => Length * Width;
    public override double CalculatePerimeter() => 2 * (Length + Width);
}

public class Circle : Shape
{
    public Circle(double radius)
    {
        Radius = radius;
    }

    public double Radius { get; }

    public override double CalculateArea() => Math.PI * Radius * Radius;
    public override double CalculatePerimeter() => 2 * Math.PI * Radius;
}

public class Square : Shape
{
    public Square(double side)
    {
        Side = side;
    }

    public double Side { get; }

    public override double CalculateArea() => Side * Side;
    public override double CalculatePerimeter() => 4 * Side;
}

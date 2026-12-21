namespace CSharpExercises
{
    public class Rectangle
    {
        public double Length;
        public double Width;

        public Rectangle(double length, double width)
        {
            Length = length;
            Width = width;
        }

        public double CalculateArea() => Length * Width;

        public double CalculatePerimeter() => 2 * (Length + Width);
    }
}
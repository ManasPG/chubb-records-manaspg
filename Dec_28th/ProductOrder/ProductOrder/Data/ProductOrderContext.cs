using Microsoft.EntityFrameworkCore;
using ProductOrder.Models;

public class ProductOrderContext(DbContextOptions<ProductOrderContext> options) : DbContext(options)
{
    public DbSet<ProductOrder.Models.Product> Product { get; set; } = default!;
    public DbSet<ProductOrder.Models.Order> Order { get; set; } = default!;
}

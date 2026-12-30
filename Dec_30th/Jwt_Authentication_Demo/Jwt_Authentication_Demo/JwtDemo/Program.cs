using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Security.Cryptography;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using JwtDemo.Data;
using System.Security.Claims;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Demo key: generated automatically on startup, never stored in source.
var signingKey = new SymmetricSecurityKey(
    RandomNumberGenerator.GetBytes(32)
);

// Share the same key with the login controller.
builder.Services.AddSingleton(signingKey);

// Validate bearer tokens presented to protected endpoints.
builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],

            ValidateAudience = true,
            ValidAudience = builder.Configuration["Jwt:Audience"],

            ValidateIssuerSigningKey = true,
            IssuerSigningKey = signingKey,
            ValidAlgorithms = new[] { SecurityAlgorithms.HmacSha256 },

            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero
        };
    });

builder.Services.AddAuthorization();

builder.Services.AddDbContext<AuthDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

builder.Services.AddIdentityCore<IdentityUser>()
    .AddRoles<IdentityRole>()
    .AddEntityFrameworkStores<AuthDbContext>();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    using var scope = app.Services.CreateScope();

    var roleManager = scope.ServiceProvider
        .GetRequiredService<RoleManager<IdentityRole>>();

    var userManager = scope.ServiceProvider
        .GetRequiredService<UserManager<IdentityUser>>();

    // Create roles
    foreach (var role in new[] { "Admin", "Customer" })
    {
        if (!await roleManager.RoleExistsAsync(role))
        {
            await roleManager.CreateAsync(new IdentityRole(role));
        }
    }

    // Assign roles to existing users
    var rahul = await userManager.FindByNameAsync("rahul");
    var amit = await userManager.FindByNameAsync("amit");

    if (rahul != null &&
        !await userManager.IsInRoleAsync(rahul, "Admin"))
    {
        await userManager.AddToRoleAsync(rahul, "Admin");

        await userManager.AddClaimAsync(
            rahul, new Claim("Department", "Inventory")
        );
    }

    if (amit != null &&
        !await userManager.IsInRoleAsync(amit, "Customer"))
    {
        await userManager.AddToRoleAsync(amit, "Customer");

        await userManager.AddClaimAsync(
            amit, new Claim("Department", "Sales")
        );
    }
}

//app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();

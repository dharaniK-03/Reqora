using Microsoft.EntityFrameworkCore;
using Reqora.Api.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

// Register Neon PostgreSQL
builder.Services.AddDbContext<ReqoraDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("Reqora")));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
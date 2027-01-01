using Microsoft.EntityFrameworkCore;
using Reqora.Api.Data.Entities;

namespace Reqora.Api.Data;

public class ReqoraDbContext : DbContext
{
    public ReqoraDbContext(DbContextOptions<ReqoraDbContext> options)
        : base(options) { }

    public DbSet<Project> Projects => Set<Project>();
}
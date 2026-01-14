using System.Text.Json;
using BulletinBoard.Api.Models;

namespace BulletinBoard.Api.Services;

public class JsonAdService
{
    private readonly string _path = "Data/ads.json";

    public List<Ad> GetAll()
    {
        if (!File.Exists(_path)) return new();
        var json = File.ReadAllText(_path);
        return JsonSerializer.Deserialize<List<Ad>>(json) ?? new();
    }

    public void Save(List<Ad> ads)
    {
        var json = JsonSerializer.Serialize(ads, new JsonSerializerOptions { WriteIndented = true });
        File.WriteAllText(_path, json);
    }
}

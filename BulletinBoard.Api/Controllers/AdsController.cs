using BulletinBoard.Api.Models;
using BulletinBoard.Api.Services;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/ads")]
public class AdsController : ControllerBase
{
    private readonly JsonAdService _service = new();

    [HttpGet]
    public IActionResult GetAll() => Ok(_service.GetAll());

    [HttpPost]
    public IActionResult Create(Ad ad)
    {
        var ads = _service.GetAll();
        ad.Id = ads.Count == 0 ? 1 : ads.Max(a => a.Id) + 1;
        ad.CreatedAt = DateTime.Now;
        ads.Add(ad);
        _service.Save(ads);
        return Ok(ad);
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, Ad updated)
    {
        var ads = _service.GetAll();
        var ad = ads.FirstOrDefault(a => a.Id == id);
        if (ad == null) return NotFound();

        ad.Title = updated.Title;
        ad.Description = updated.Description;
        ad.Category = updated.Category;
        ad.Location = updated.Location;

        _service.Save(ads);
        return Ok(ad);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var ads = _service.GetAll();
        var ad = ads.FirstOrDefault(a => a.Id == id);
        if (ad == null) return NotFound();

        ads.Remove(ad);
        _service.Save(ads);
        return NoContent();
    }
}

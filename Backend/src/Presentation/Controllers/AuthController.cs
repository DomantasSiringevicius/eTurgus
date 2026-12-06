using System.Security.Claims;
using Backend.Application.Dtos.Auth;
using Backend.Application.Exceptions;
using Backend.Application.UseCases.Auth.GetCurrentUser;
using Backend.Application.UseCases.Auth.Login;
using Backend.Application.UseCases.Auth.Logout;
using Backend.Application.UseCases.Auth.Refresh;
using Backend.Application.UseCases.Auth.Register;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Presentation.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(IMediator mediator) : ControllerBase
{
    private const string RefreshTokenCookie = "refreshToken";

    [HttpPost("register")]
    public async Task<IActionResult> RegisterAsync([FromForm] RegisterCommand command)
    {
        try
        {
            var result = await mediator.Send(command);
            return StatusCode(StatusCodes.Status201Created, result);
        }
        catch (ConflictException ex)
        {
            return Conflict(ex.Message);
        }
        catch (ValidationException ex)
        {
            return UnprocessableEntity(ex.Message);
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> LoginAsync([FromForm] LoginCommand command)
    {
        try
        {
            var result = await mediator.Send(command);
            SetRefreshTokenCookie(result);
            return Ok(result);
        }
        catch (UnauthorizedException ex)
        {
            return Unauthorized(ex.Message);
        }
    }

    [HttpPost("refresh")]
    public async Task<IActionResult> RefreshAsync()
    {
        var refreshToken = Request.Cookies[RefreshTokenCookie];

        if (string.IsNullOrEmpty(refreshToken))
        {
            return Unauthorized("Refresh token cookie is missing.");
        }

        try
        {
            var result = await mediator.Send(new RefreshCommand { RefreshToken = refreshToken });
            SetRefreshTokenCookie(result);
            return Ok(result);
        }
        catch (UnauthorizedException ex)
        {
            return Unauthorized(ex.Message);
        }
    }

    [HttpPost("logout")]
    public async Task<IActionResult> LogoutAsync()
    {
        var refreshToken = Request.Cookies[RefreshTokenCookie];

        if (!string.IsNullOrEmpty(refreshToken))
        {
            await mediator.Send(new LogoutCommand { RefreshToken = refreshToken });
        }

        Response.Cookies.Delete(RefreshTokenCookie, CreateRefreshTokenCookieOptions());

        return NoContent();
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> GetCurrentUserAsync()
    {
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        try
        {
            var result = await mediator.Send(new GetCurrentUserQuery(userId));
            return Ok(result);
        }
        catch (NotFoundException ex)
        {
            return NotFound(ex.Message);
        }
    }

    private void SetRefreshTokenCookie(TokenDto token)
    {
        var options = CreateRefreshTokenCookieOptions();
        options.Expires = token.RefreshTokenExpiresAt;

        Response.Cookies.Append(RefreshTokenCookie, token.RefreshToken, options);
    }

    // Frontend ir backend yra skirtinguose domenuose, todel reikia SameSite=None.
    // Partitioned leidzia slapuka naudoti ir narsyklems, kurios blokuoja treciuju saliu slapukus.
    private static CookieOptions CreateRefreshTokenCookieOptions()
    {
        var options = new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.None,
            Path = "/api/auth"
        };
        options.Extensions.Add("Partitioned");

        return options;
    }
}
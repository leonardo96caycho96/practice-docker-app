import { Body, Controller, Get, Post, Res, Req } from '@nestjs/common';
import type { Response, Request } from 'express';
import { UsersService } from '../users/users.service';

@Controller('admin')
export class AuthController {
  constructor(private usersService: UsersService) {}

  @Get('login')
  loginPage(@Res() res: Response) {
    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <script src="https://cdn.tailwindcss.com"></script>
  <title>Admin Login</title>
</head>
<body class="bg-gray-50 p-6">
  <div class="max-w-md mx-auto bg-white p-6 rounded shadow">
    <h1 class="text-2xl font-bold mb-4">Admin Login</h1>
    <form method="post" action="/admin/login" class="flex flex-col gap-3">
      <input name="user" placeholder="Email" class="border p-2" />
      <input name="pass" placeholder="Password" type="password" class="border p-2" />
      <button class="bg-blue-600 text-white px-4 py-2">Login</button>
    </form>
  </div>
</body>
</html>`;
    res.send(html);
  }

  @Post('login')
  async doLogin(@Body() body: any, @Res() res: Response, @Req() req: Request) {
    const { user, pass } = body || {};
    const u = await this.usersService.findByEmail(user);
    if (u && (await this.usersService.validatePassword(u, pass))) {
      res.cookie('ADMIN_AUTH', '1', { httpOnly: true, path: '/' });
      return res.redirect('/admin/users');
    }
    return res.send('<p>Invalid credentials. <a href="/admin/login">Try again</a></p>');
  }

  @Get('logout')
  logout(@Res() res: Response) {
    res.clearCookie('ADMIN_AUTH', { path: '/' });
    return res.redirect('/');
  }
}

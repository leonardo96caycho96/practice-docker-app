import { Body, Controller, Get, Post, Res, Req } from '@nestjs/common';
import type { Response, Request } from 'express';
import { NamesService } from './names.service';

@Controller()
export class NamesController {
  constructor(private namesService: NamesService) {}

  @Get()
  async home(@Res() res: Response) {
    const names = await this.namesService.findAll();
    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <script src="https://cdn.tailwindcss.com"></script>
  <title>Home</title>
</head>
<body class="bg-gray-50 p-6">
  <div class="max-w-3xl mx-auto">
    <header class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Names</h1>
      <nav>
        <a href="/admin/login" class="text-blue-600">Admin</a>
      </nav>
    </header>
    <ul class="space-y-2">
      ${names.map(n => `<li class="bg-white p-4 rounded shadow">${n.name}</li>`).join('')}
    </ul>
  </div>
</body>
</html>`;
    res.send(html);
  }

  @Post('admin/names/add')
  async addName(@Body() body: any, @Res() res: Response, @Req() req: Request) {
    // simple admin check
    if (!(req.cookies && req.cookies.ADMIN_AUTH === '1')) return res.redirect('/admin/login');
    const { name } = body;
    if (name) await this.namesService.create(name);
    return res.redirect('/admin/names');
  }

  @Get('admin/names')
  async adminList(@Res() res: Response, @Req() req: Request) {
    if (!(req.cookies && req.cookies.ADMIN_AUTH === '1')) return res.redirect('/admin/login');
    const names = await this.namesService.findAll();
    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <script src="https://cdn.tailwindcss.com"></script>
  <title>Admin - Names</title>
</head>
<body class="bg-gray-100 p-6">
  <div class="max-w-3xl mx-auto bg-white p-6 rounded shadow">
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold">Manage Names</h1>
      <div>
        <a href="/admin/users" class="text-blue-600 mr-4">Manage Users</a>
        <a href="/admin/logout" class="text-red-600">Logout</a>
      </div>
    </div>
    <ul class="space-y-2">
      ${names.map(n => `<li class="border p-2 rounded">${n.id} — ${n.name}</li>`).join('')}
    </ul>
    <form method="post" action="/admin/names/add" class="mt-6 flex gap-2">
      <input name="name" placeholder="New name" class="border p-2 flex-1" required />
      <button class="bg-green-600 text-white px-4 py-2">Add</button>
    </form>
  </div>
</body>
</html>`;
    res.send(html);
  }
}

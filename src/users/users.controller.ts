import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { UsersService } from './users.service';

function adminGuard(req: Request): boolean {
  return req.cookies && req.cookies.ADMIN_AUTH === '1';
}

@Controller('admin/users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  async getUsers(@Req() req: Request, @Res() res: Response) {
    if (!adminGuard(req)) return res.redirect('/admin/login');
    const users = await this.usersService.findAll();
    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <script src="https://cdn.tailwindcss.com"></script>
  <title>Admin - Users</title>
</head>
<body class="bg-gray-100 p-6">
  <div class="max-w-4xl mx-auto bg-white p-6 rounded shadow">
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold">Registered Users</h1>
      <div>
        <a href="/admin/names" class="text-blue-600 mr-4">Manage Names</a>
        <a href="/admin/logout" class="text-red-600">Logout</a>
      </div>
    </div>
    <table class="w-full table-auto">
      <thead><tr class="text-left"><th>ID</th><th>Name</th><th>Email</th></tr></thead>
      <tbody>
        ${users.map(u => `<tr class="border-t"><td class="py-2">${u.id}</td><td>${u.name}</td><td>${u.email}</td></tr>`).join('')}
      </tbody>
    </table>
    <form method="post" action="/admin/users/add" class="mt-6 flex gap-2">
      <input name="name" placeholder="Name" class="border p-2 flex-1" required />
      <input name="email" placeholder="Email" class="border p-2 flex-1" required />
      <button class="bg-blue-600 text-white px-4 py-2">Add</button>
    </form>
  </div>
</body>
</html>`;
    res.send(html);
  }

  @Post('add')
  async addUser(@Body() body: any, @Req() req: Request, @Res() res: Response) {
    if (!adminGuard(req)) return res.redirect('/admin/login');
    const { name, email, password } = body;
    if (name && email) await this.usersService.create(name, email, password);
    return res.redirect('/admin/users');
  }
}

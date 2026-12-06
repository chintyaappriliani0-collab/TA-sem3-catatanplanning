import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { z } from 'zod'
import { zValidator } from '@hono/zod-validator'

const app = new Hono()

// ==========================================
// 1. SKEMA VALIDASI ZOD
// ==========================================

// Skema Registrasi (Sesuai syarat dokumen: password min 8 karakter)
const registerSchema = z.object({
  nama: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(8, 'Password minimal 8 karakter'),
  umur: z.number().min(17, 'Umur minimal 17 tahun')
})

// Skema Catatan Planning / To-Do List
const todoSchema = z.object({
  judul: z.string().min(3, 'Judul rencana minimal 3 karakter'),
  kategori: z.enum(['Kuliah', 'Pribadi', 'Kerja'], {
    message: 'Kategori harus Kuliah, Pribadi, atau Kerja'
  }),
  prioritas: z.enum(['Rendah', 'Sedang', 'Tinggi']).default('Sedang'),
  deadline: z.string().min(4, 'Deadline wajib diisi (contoh: 2026-12-10)')
})

// Error handler standar agar respons 400 rapi
const validationErrorHandler = (result: any, c: any) => {
  if (!result.success) {
    return c.json(
      {
        status: 'error',
        message: 'Validasi gagal',
        errors: result.error.issues.map((issue: any) => ({
          field: issue.path.join('.'),
          message: issue.message
        }))
      },
      400
    )
  }
}

// ==========================================
// 2. PENYIMPANAN DATA SEMENTARA (IN-MEMORY)
// ==========================================
interface TodoItem {
  id: number
  judul: string
  kategori: 'Kuliah' | 'Pribadi' | 'Kerja'
  prioritas: 'Rendah' | 'Sedang' | 'Tinggi'
  deadline: string
  selesai: boolean
}

let todos: TodoItem[] = [
  {
    id: 1,
    judul: 'Menyelesaikan Tugas Akhir Pemrograman Web',
    kategori: 'Kuliah',
    prioritas: 'Tinggi',
    deadline: '2026-12-10',
    selesai: false
  }
]
let nextId = 2

// ==========================================
// 3. ENDPOINT API
// ==========================================

app.get('/', (c) => {
  return c.text('Server API Planning & Auth berjalan normal!')
})

// Endpoint Registrasi
app.post(
  '/api/auth/register',
  zValidator('json', registerSchema, validationErrorHandler),
  (c) => {
    const validData = c.req.valid('json')
    return c.json(
      {
        status: 'success',
        message: 'Pendaftaran akun berhasil',
        data: {
          nama: validData.nama,
          email: validData.email,
          umur: validData.umur
        }
      },
      201
    )
  }
)

// Ambil semua catatan planning
app.get('/api/todos', (c) => {
  return c.json({
    status: 'success',
    total: todos.length,
    data: todos
  })
})

// Tambah catatan planning baru
app.post(
  '/api/todos',
  zValidator('json', todoSchema, validationErrorHandler),
  (c) => {
    const body = c.req.valid('json')
    const newTodo: TodoItem = {
      id: nextId++,
      judul: body.judul,
      kategori: body.kategori,
      prioritas: body.prioritas,
      deadline: body.deadline,
      selesai: false
    }
    todos.push(newTodo)

    return c.json(
      {
        status: 'success',
        message: 'Catatan planning berhasil ditambahkan',
        data: newTodo
      },
      201
    )
  }
)

// Tandai selesai / belum selesai
app.patch('/api/todos/:id/toggle', (c) => {
  const id = Number(c.req.param('id'))
  const todo = todos.find((item) => item.id === id)

  if (!todo) {
    return c.json({ status: 'error', message: 'Catatan tidak ditemukan' }, 404)
  }

  todo.selesai = !todo.selesai
  return c.json({
    status: 'success',
    message: 'Status catatan diperbarui',
    data: todo
  })
})

// Hapus catatan planning
app.delete('/api/todos/:id', (c) => {
  const id = Number(c.req.param('id'))
  const index = todos.findIndex((item) => item.id === id)

  if (index === -1) {
    return c.json({ status: 'error', message: 'Catatan tidak ditemukan' }, 404)
  }

  todos.splice(index, 1)
  return c.json({
    status: 'success',
    message: 'Catatan berhasil dihapus'
  })
})

const port = 3000
console.log(`Server berjalan di http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port
})
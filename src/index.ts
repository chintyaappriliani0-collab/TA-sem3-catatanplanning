import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { z } from 'zod'
import { zValidator } from '@hono/zod-validator'

const app = new Hono()

// Skema validasi pendaftaran akun (Zod v4)
const registerSchema = z.object({
  nama: z
    .string({ error: 'Nama wajib diisi dan harus berupa teks' })
    .min(3, { error: 'Nama minimal 3 karakter' }),
  email: z
    .string({ error: 'Email wajib diisi' })
    .email({ error: 'Format email tidak valid' }),
  password: z
    .string({ error: 'Password wajib diisi' })
    .min(8, { error: 'Password minimal 8 karakter' }),
  umur: z
    .number({ error: 'Umur wajib diisi dan harus berupa angka' })
    .min(17, { error: 'Umur minimal 17 tahun' })
})

// Endpoint POST /api/auth/register
app.post(
  '/api/auth/register',
  zValidator('json', registerSchema, (result, c) => {
    if (!result.success) {
      return c.json(
        {
          status: 'error',
          message: 'Validasi gagal',
          errors: result.error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        },
        400
      )
    }
  }),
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
app.get('/', (c) => {
  return c.text('Server API Auth berjalan normal! Gunakan POST /api/auth/register')
})
const port = 3000
console.log(`Server berjalan di http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port
})
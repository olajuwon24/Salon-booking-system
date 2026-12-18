const { z } = require('zod');

exports.registerSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8),
});

exports.loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

exports.createServiceSchema = z.object({
  name: z.string().trim().min(2),
  durationMinutes: z.number().int().positive(),
  price: z.number().positive(),
  providerId: z.string().uuid().optional(),
});

exports.updateServiceSchema = z.object({
  name: z.string().trim().min(2).optional(),
  durationMinutes: z.number().int().positive().optional(),
  price: z.number().positive().optional(),
});

exports.availabilitySchema = z.object({
  dayOfWeek: z.number().int().min(1).max(7),
  startTime: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/),
  endTime: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/),
});

exports.createBookingSchema = z.object({
  serviceId: z.number().int().positive(),
  startAt: z.string().min(1),
});

exports.statusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'cancelled', 'completed']),
});
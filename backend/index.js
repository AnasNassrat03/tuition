const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();

// ✅ Proper CORS setup to allow requests from frontend
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origin.startsWith('http://localhost')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type'],
}));

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && origin.startsWith('http://localhost')) {
    res.header('Access-Control-Allow-Origin', origin);
  }
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});


// ✅ Parse JSON requests
app.use(express.json());

// ⏰ Default time slots from 18:00 to 21:00
const defaultSlots = ['18:00', '19:00', '20:00', '21:00'];

// 📅 Get available time slots for a specific date
app.get('/availability/:date', async (req, res) => {
  const date = req.params.date;
  try {
    const availability = await prisma.availability.findUnique({ where: { date } });
    res.json(availability || { date, slots: defaultSlots });
  } catch (err) {
    console.error('❌ Error fetching availability:', err);
    res.status(500).json({ error: 'Error fetching availability' });
  }
});

// 📝 Add or update available slots for a date
app.post('/availability', async (req, res) => {
  const { date, slots } = req.body;
  try {
    const existing = await prisma.availability.findUnique({ where: { date } });

    const availability = existing
      ? await prisma.availability.update({ where: { date }, data: { slots } })
      : await prisma.availability.create({ data: { date, slots } });

    res.json(availability);
  } catch (err) {
    console.error('❌ Error saving availability:', err);
    res.status(500).json({ error: 'Error saving availability' });
  }
});

// 📌 Book a session
app.post('/bookings', async (req, res) => {
  const { name, email, date, time } = req.body;
  try {
    const existing = await prisma.booking.findFirst({ where: { date, time } });

    if (existing) {
      return res.status(409).json({ error: '❌ Slot already booked' });
    }

    const booking = await prisma.booking.create({
      data: { name, email, date, time }
    });

    res.status(201).json(booking);
  } catch (err) {
    console.error('❌ Error creating booking:', err);
    res.status(500).json({ error: 'Error creating booking' });
  }
});

// 🚀 Start server
const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});

// 🔍 Get all availability records
app.get('/admin/availability', async (req, res) => {
  try {
    const allAvailability = await prisma.availability.findMany();
    res.json(allAvailability);
  } catch (err) {
    console.error('❌ Error fetching all availability:', err);
    res.status(500).json({ error: 'Error fetching availability' });
  }
});

// ✏️ Update time slots for a specific date
app.put('/admin/availability/:date', async (req, res) => {
  const { date } = req.params;
  const { slots } = req.body;

  try {
    const existing = await prisma.availability.findUnique({ where: { date } });

    const updated = existing
      ? await prisma.availability.update({ where: { date }, data: { slots } })
      : await prisma.availability.create({ data: { date, slots } });

    res.json(updated);
  } catch (err) {
    console.error('❌ Error updating availability:', err);
    res.status(500).json({ error: 'Error updating availability' });
  }
});

// 📋 Get all bookings
app.get('/admin/bookings', async (req, res) => {
  try {
    const allBookings = await prisma.booking.findMany({ orderBy: { date: 'asc' } });
    res.json(allBookings);
  } catch (err) {
    console.error('❌ Error fetching bookings:', err);
    res.status(500).json({ error: 'Error fetching bookings' });
  }
});

// ❌ Cancel a booking by ID
app.delete('/admin/bookings/:id', async (req, res) => {
  const bookingId = parseInt(req.params.id);
  try {
    await prisma.booking.delete({ where: { id: bookingId } });
    res.json({ message: '✅ Booking cancelled successfully' });
  } catch (err) {
    console.error('❌ Error cancelling booking:', err);
    res.status(500).json({ error: 'Error cancelling booking' });
  }
});

app.delete('/admin/availability/:date', async (req, res) => {
  try {
    await prisma.availability.delete({ where: { date: req.params.date } });
    res.json({ message: '✅ Availability deleted successfully' });
  } catch (err) {
    console.error('❌ Error deleting availability:', err);
    res.status(500).json({ error: 'Error deleting availability' });
  }
});

import express from 'express';
import prisma from '../db.js';
import verifyToken from '../middleware/authMiddleware.js'; 
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const keyword = typeof req.query.keyword === 'string' ? req.query.keyword.trim() : '';
    const city = typeof req.query.city === 'string' ? req.query.city.trim() : '';
    const filters = [];

    if (keyword) {
      filters.push({
        OR: [
          { title: { contains: keyword, mode: 'insensitive' } },
          { company: { contains: keyword, mode: 'insensitive' } },
          { description: { contains: keyword, mode: 'insensitive' } },
        ],
      });
    }

    if (city) {
      filters.push({ city: { equals: city, mode: 'insensitive' } });
    }

    const jobs = await prisma.job.findMany({
      where: filters.length > 0 ? { AND: filters } : undefined,
      include: {
        postedBy: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ message: 'Server error while fetching jobs' });
  }
});


router.get('/my-jobs', verifyToken, async (req, res) => {
  try {
    const myJobs = await prisma.job.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });
    return res.status(200).json(myJobs);
  } catch (error) {
    console.error('Error fetching user jobs:', error);
    return res.status(500).json({ error: error.message });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const job = await prisma.job.findUnique({
      where: { id },
      include: {
        postedBy: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    return res.status(200).json(job);
  } catch (error) {
    console.error(`Error fetching job ${req.params.id}:`, error);
    return res.status(500).json({ error: error.message });
  }
});


router.post('/', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'employer') {
      return res.status(403).json({ message: 'Only employers can post jobs' });
    }

    const { title, company, city, salary, description, requirements } = req.body;

    if (!title || !company || !city || !salary || !description || !requirements) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newJob = await prisma.job.create({
      data: {
        title,
        company,
        city,
        salary,
        description,
        requirements,
        userId: req.user.id,
      },
    });

    return res.status(201).json({ message: 'Job created successfully', job: newJob });
  } catch (error) {
    console.error('Error creating job:', error);
    return res.status(500).json({ error: error.message });
  }
});


router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, company, city, salary, description, requirements } = req.body;

    const job = await prisma.job.findUnique({ where: { id } });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.userId !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized to edit this job' });
    }

    const updatedJob = await prisma.job.update({
      where: { id },
      data: { title, company, city, salary, description, requirements },
    });

    return res.status(200).json({ message: 'Job updated successfully', job: updatedJob });
  } catch (error) {
    console.error(`Error updating job ${req.params.id}:`, error);
    return res.status(500).json({ error: error.message });
  }
});


router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    const job = await prisma.job.findUnique({ where: { id } });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.userId !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized to delete this job' });
    }

    await prisma.job.delete({ where: { id } });

    return res.status(200).json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error(`Error deleting job ${req.params.id}:`, error);
    return res.status(500).json({ error: error.message });
  }
});

export default router;
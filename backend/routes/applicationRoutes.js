import express from 'express';
import prisma from '../db.js';
import verifyToken from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { jobId, name, email, link } = req.body;

    if (!jobId || !name || !email || !link) {
      return res.status(400).json({ message: 'All application fields are required' });
    }

    const application = await prisma.application.create({
      data: {
        jobId,
        name,
        email,
        link,
      },
    });

    return res.status(201).json({
      message: 'Application submitted successfully',
      application,
    });
  } catch (error) {
    console.error('Error submitting application:', error);
    return res.status(500).json({ error: error.message });
  }
});

router.get('/jobs/:jobId', verifyToken, async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.userId !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized to view applicants for this job' });
    }

    const applications = await prisma.application.findMany({
      where: { jobId },
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json(applications);
  } catch (error) {
    console.error(`Error fetching applications for job ${req.params.jobId}:`, error);
    return res.status(500).json({ error: error.message });
  }
});

export default router;
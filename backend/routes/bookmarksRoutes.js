import express from 'express';
import prisma from '../db.js';
import verifyToken from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const bookmarks = await prisma.bookmark.findMany({
      where: { userId },
      include: {
        job: {
          include: {
            postedBy: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const savedJobs = bookmarks.map((entry) => entry.job);

    return res.status(200).json(savedJobs);
  } catch (error) {
    console.error('Error fetching bookmarks:', error);
    return res.status(500).json({ error: error.message });
  }
});

router.get('/ids', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const bookmarks = await prisma.bookmark.findMany({
      where: { userId },
      select: { jobId: true },
    });

    const bookmarkedIds = bookmarks.map((b) => b.jobId);

    return res.status(200).json(bookmarkedIds);
  } catch (error) {
    console.error('Error fetching bookmark IDs:', error);
    return res.status(500).json({ error: error.message });
  }
});

router.post('/:jobId', verifyToken, async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.user.id;

    const jobExists = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!jobExists) {
      return res.status(404).json({ message: 'Job listing not found' });
    }

    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        userId_jobId: {
          userId,
          jobId,
        },
      },
    });

    if (existingBookmark) {
      await prisma.bookmark.delete({
        where: { id: existingBookmark.id },
      });

      return res.status(200).json({
        bookmarked: false,
        message: 'Job removed from bookmarks',
      });
    } else {
      const newBookmark = await prisma.bookmark.create({
        data: {
          userId,
          jobId,
        },
      });

      return res.status(201).json({
        bookmarked: true,
        message: 'Job bookmarked successfully',
        bookmark: newBookmark,
      });
    }
  } catch (error) {
    console.error(`Error toggling bookmark for job ${req.params.jobId}:`, error);
    return res.status(500).json({ error: error.message });
  }
});

export default router;
import { Router } from 'express';
import { getAllListing, getListingById, createListing, updateListing, deleteListing } from '../controllers/listingController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
const router = Router();

router.get('/',  getAllListing);
router.get('/:id' , getListingById);
router.post('/', authMiddleware , createListing);
router.put('/:id', authMiddleware, updateListing);
router.delete('/:id', authMiddleware , deleteListing);

export default router;
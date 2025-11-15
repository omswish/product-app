import express from 'express';
import { 
  getProducts, 
  getProductById, 
  getProductsByCategory 
} from '../controllers/productController.js';
import verifyToken from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/all', getProducts);
router.get('/:id', getProductById);
router.get('/category/:category', getProductsByCategory);

export default router;

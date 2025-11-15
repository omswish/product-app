import axios from 'axios';

const FAKESTORE_API_URL = 'https://fakestoreapi.com/products';

export const getProducts = async (req, res) => {
  try {
    const response = await axios.get(FAKESTORE_API_URL);
    res.status(200).json({
      message: 'Products fetched successfully',
      data: response.data,
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${FAKESTORE_API_URL}/${id}`);
    res.status(200).json({
      message: 'Product fetched successfully',
      data: response.data,
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

export const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const response = await axios.get(`${FAKESTORE_API_URL}/category/${category}`);
    res.status(200).json({
      message: 'Products fetched by category',
      data: response.data,
    });
  } catch (error) {
    console.error('Error fetching products by category:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

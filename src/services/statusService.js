const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

export const checkOrderStatus = async (orderId) => {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Google Script URL is not configured.');
  }

  try {
    // For GET requests, append orderId as query parameter
    // Google Apps Script expects: ?orderId=ORD-123
    const url = `${GOOGLE_SCRIPT_URL}?orderId=${encodeURIComponent(orderId)}`;
    
    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
    });

    if (!response.ok) {
      throw new Error('Failed to check order status');
    }

    const data = await response.json();
    console.log('data greg',data)
    return data;
  } catch (error) {
    console.error('Error checking order status:', error);
    // Return default status if check fails
    return {
      orderId: orderId,
      status: 'in-progress',
      customerName: '',
    };
  }
};

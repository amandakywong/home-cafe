const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

export const submitOrder = async (orderData) => {
  console.log(orderData)
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error(
      'Google Script URL is not configured. Please set VITE_GOOGLE_SCRIPT_URL in your .env file.'
    );
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify(orderData), // IMPORTANT: no headers
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();

    if (!data.orderId) {
      throw new Error('No orderId returned from server');
    }

    return data; // { success: true, orderId }

  } catch (error) {
    console.error('Error submitting order:', error);
    throw new Error('Failed to submit order. Please try again.');
  }
};

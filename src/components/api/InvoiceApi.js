export const getInvoiceData = async () => {
  const res = await fetch('https://your-api-url.com/invoice');
  if (!res.ok) throw new Error('Network response was not ok');
  return res.json();
};

// In a real app, fetch from DB. Here we return dummy JSON.
export const getUserData = (req, res) => {
  const { id } = req.params;
  res.json({
    internName: 'Ojasv Singh',
    referralCode: 'ojasv2025',
    totalRaised: 1250,   // any number
  });
};

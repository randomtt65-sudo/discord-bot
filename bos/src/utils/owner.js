const OWNER_ID = process.env.OWNER_ID;

// Check if user is bot owner
function isOwner(userId) {
  if (!OWNER_ID) {
    console.warn('⚠️ OWNER_ID not set in .env file');
    return false;
  }
  return String(userId) === String(OWNER_ID);
}

module.exports = {
  isOwner,
};

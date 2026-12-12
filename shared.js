const START_DAY = 12;      // day of the month that unlocks coupon 1
const COUPON_COUNT = 12;   // coupons per person

function getDayNumber() {
  return new Date().getDate() - START_DAY + 1;
}

function requireLogin() {
  const user = localStorage.getItem("userLogin");
  if (user !== "mom" && user !== "dad") {
    window.location.href = "login.html";
    return null;
  }
  return user;
}

const currentUser = requireLogin();   // "mom", "dad", or null (redirecting)
const dayNumber = getDayNumber();

function couponPath(day) {
  return `coupons/${currentUser}/${day}.png`;
}

function claimedKey() {
  return `lastClaimedDay_${currentUser}`;   // separate progress for each parent
}
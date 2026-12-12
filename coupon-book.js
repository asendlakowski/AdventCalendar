if (currentUser) {
  const lastClaimedDay = Number(localStorage.getItem(claimedKey())) || 0;
  const grid = document.getElementById("coupon-grid");

  for (let i = 1; i <= COUPON_COUNT; i++) {
    const unlocked = i < dayNumber || (i === dayNumber && lastClaimedDay >= i);

    const slot = document.createElement("div");
    slot.className = "coupon-slot" + (unlocked ? "" : " locked");

    if (unlocked) {
      const img = document.createElement("img");
      img.src = couponPath(i);
      img.alt = `Coupon ${i}`;
      slot.appendChild(img);
    } else {
      slot.textContent = "🔒 Day " + i;
    }
    grid.appendChild(slot);
  }
}
const isPhone = /iPhone|Android.*Mobile|Windows Phone/i.test(
  navigator.userAgent
);

console.log(isPhone ? "Phone" : "Not identified as a phone");


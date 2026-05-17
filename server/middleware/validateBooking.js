const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[0-9\-() ]{9,}$/;

export const validateBookingBody = (req, res, next) => {
  const { passengerName, phone, email } = req.body;
  const errors = [];

  if (!passengerName?.trim()) {
    errors.push("passengerName is required");
  }
  if (!phone?.trim() || !phoneRegex.test(phone.trim())) {
    errors.push("phone is invalid");
  }
  if (!email?.trim() || !emailRegex.test(email.trim())) {
    errors.push("email is invalid");
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  next();
};

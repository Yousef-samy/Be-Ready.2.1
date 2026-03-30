/* ============================================
   Be Ready - Validation Utilities
   ============================================ */

/**
 * @fileoverview Unified validation functions for forms
 * @version 1.0.0
 * @author Be Ready Team
 * @description Email, password, and input validation utilities
 */

const Validation = {
  /**
   * Validate email address format
   * @param {string} email - Email address to validate
   * @returns {boolean} True if valid, false otherwise
   */
  email(email) {
    if (!email || typeof email !== "string") return false;

    // Improved regex for email validation
    // Ensures: valid characters, @ symbol, domain, TLD (2+ chars)
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Additional checks
    const hasConsecutiveDots = /\.\./.test(email);
    const startsOrEndsWithDot = /^\.|\.$/.test(email.split("@")[0]);
    const domainPart = email.split("@")[1];
    const hasValidDomain = domainPart && domainPart.length >= 4; // at least "a.co"

    return (
      emailRegex.test(email) &&
      !hasConsecutiveDots &&
      !startsOrEndsWithDot &&
      hasValidDomain
    );
  },

  /**
   * Validate password strength
   * @param {string} password - Password to validate
   * @returns {Object} Validation result with checks, score, and strength level
   */
  password(password) {
    if (!password || typeof password !== "string") {
      return {
        checks: {
          length: false,
          uppercase: false,
          lowercase: false,
          number: false,
          special: false,
        },
        score: 0,
        strength: "invalid",
        isValid: false,
      };
    }

    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password),
    };

    const score = Object.values(checks).filter(Boolean).length;
    const strengthLevels = [
      "invalid",
      "weak",
      "fair",
      "good",
      "strong",
      "excellent",
    ];
    const strength = strengthLevels[score] || "invalid";

    // Check for common patterns
    const isCommon = this.isCommonPassword(password);
    const hasRepeatingChars = /(.)\1{3,}/.test(password); // 4+ same chars in a row
    const isSequential = /(?:abc|bcd|cde|def|123|234|345|456)/i.test(password);

    const isValid =
      score >= 3 && !isCommon && !hasRepeatingChars && !isSequential;

    return {
      checks,
      score,
      strength,
      isValid,
      warnings: {
        common: isCommon,
        repeating: hasRepeatingChars,
        sequential: isSequential,
      },
    };
  },

  /**
   * Check if password is in common password list
   * @param {string} password - Password to check
   * @returns {boolean} True if common, false otherwise
   */
  isCommonPassword(password) {
    if (!password) return true;

    const commonPasswords = [
      "password",
      "password123",
      "12345678",
      "qwerty",
      "abc123",
      "monkey",
      "letmein",
      "welcome",
      "admin",
      "login",
      "123456",
      "123456789",
      "qwerty123",
      "password1",
      "12345",
      "iloveyou",
      "princess",
      "admin123",
      "welcome123",
    ];

    const lowerPassword = password.toLowerCase();
    return commonPasswords.some((common) => lowerPassword.includes(common));
  },

  /**
   * Validate name input
   * @param {string} name - Name to validate
   * @param {number} minLength - Minimum length (default: 3)
   * @returns {Object} Validation result
   */
  name(name, minLength = 3) {
    if (!name || typeof name !== "string") {
      return { isValid: false, error: "Name is required" };
    }

    const trimmed = name.trim();

    if (trimmed.length < minLength) {
      return {
        isValid: false,
        error: `Name must be at least ${minLength} characters`,
      };
    }

    // Only allow letters, spaces, hyphens, and apostrophes
    const validNameRegex = /^[a-zA-Z\u0600-\u06FF\s'-]+$/;
    if (!validNameRegex.test(trimmed)) {
      return {
        isValid: false,
        error:
          "Name can only contain letters, spaces, hyphens, and apostrophes",
      };
    }

    return { isValid: true, value: trimmed };
  },

  /**
   * Validate phone number (supports Egyptian numbers)
   * @param {string} phone - Phone number to validate
   * @returns {Object} Validation result
   */
  phone(phone) {
    if (!phone || typeof phone !== "string") {
      return { isValid: false, error: "Phone number is required" };
    }

    // Remove spaces, dashes, and parentheses
    const cleaned = phone.replace(/[\s\-()]/g, "");

    // Egyptian phone: 11 digits starting with 01
    // Or international: +20 followed by 10 digits
    const egyptianRegex = /^01[0-2,5]{1}[0-9]{8}$/;
    const internationalRegex = /^\+2001[0-2,5]{1}[0-9]{8}$/;

    const isValid =
      egyptianRegex.test(cleaned) || internationalRegex.test(cleaned);

    return {
      isValid,
      value: cleaned,
      error: isValid ? null : "Invalid Egyptian phone number",
    };
  },

  /**
   * Generic required field validation
   * @param {*} value - Value to check
   * @param {string} fieldName - Name of the field for error message
   * @returns {Object} Validation result
   */
  required(value, fieldName = "This field") {
    const isEmpty =
      value === null ||
      value === undefined ||
      (typeof value === "string" && value.trim() === "") ||
      (Array.isArray(value) && value.length === 0);

    return {
      isValid: !isEmpty,
      error: isEmpty ? `${fieldName} is required` : null,
    };
  },

  /**
   * Sanitize input to prevent XSS
   * @param {string} input - Input to sanitize
   * @returns {string} Sanitized input
   */
  sanitize(input) {
    if (typeof input !== "string") return "";

    return input
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;");
  },
};

// Export for use in other files
if (typeof module !== "undefined" && module.exports) {
  module.exports = Validation;
}

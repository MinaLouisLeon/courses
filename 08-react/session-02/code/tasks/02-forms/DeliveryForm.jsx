// Task 02: a controlled form with validation.   npm run task tasks/02-forms
import { useState } from "react";

export const CITIES = ["Cairo", "Alexandria", "Giza", "Other"];

/**
 * Returns an object with an error message for each invalid field (and no key for valid ones):
 *   name     empty or spaces only      → "Enter your name"
 *   phone    after removing spaces, not 01 then 0/1/2/5 then 8 digits → "Enter an Egyptian mobile number, like 010 1234 5678"
 *   city     empty                     → "Choose a city"
 *   address  under 10 characters (trimmed) → "Enter your full address"
 */
export function validate(values) {
  // TODO
  void values;
  return {};
}

/**
 * <form aria-label="Delivery details" noValidate>, every field CONTROLLED (value/checked + onChange):
 *   <label for="name">Full name</label> <input id="name" name="name">
 *   <label for="phone">Mobile number</label> <input id="phone" name="phone" type="tel">
 *   <label for="city">City</label> <select id="city" name="city"> "Choose a city" (value "") then CITIES </select>
 *   <label for="address">Address</label> <textarea id="address" name="address">
 *   <label><input type="checkbox" name="leaveAtDoor"> Leave at the door</label>
 *   <button type="submit">Save delivery details</button>
 *
 * Errors: show a field's error only after it was left (blur) or after a submit attempt, as
 *   <p id="{field}-error">{message}</p>, with aria-invalid="true" and aria-describedby="{field}-error" on the field.
 * Submit (no reload): with errors, show them all and don't call onSubmit. Without errors, call
 *   onSubmit({ name (trimmed), phone (spaces removed), city, address (trimmed), leaveAtDoor })
 *   and show <p role="status">Thanks, {name}! We'll deliver to {city}.</p>
 */
export function DeliveryForm({ onSubmit }) {
  // TODO
  void onSubmit; void useState;
  return null;
}

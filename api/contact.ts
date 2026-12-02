/**
 * Vercel entry point only.
 *
 * Vercel looks for serverless functions inside the root /api folder, so this
 * file simply forwards the request to the real handler. All contact-form logic,
 * validation and email delivery live in /backend — keeping the backend code in
 * one place while still deploying with Vercel's zero-config setup.
 */
export { default } from "../backend/contact";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ContactFormData } from '../types';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  }>({
    type: 'idle',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setStatus({ type: 'loading', message: 'Sending message...' });
      // https://asmaessafi.onrender.com/api/contact

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });

      setStatus({
        type: 'success',
        message: 'Message sent successfully! I will get back to you soon.',
      });
    } catch (error) {
      console.error('Error sending message:', error);

      // // Simulate successful submission for demo
      // setStatus({
      //   type: 'success',
      //   message: 'Message sent successfully! I will get back to you soon.',
      // });

      // // Reset form after successful submission
      // setFormData({
      //   name: '',
      //   email: '',
      //   subject: '',
      //   message: '',
      // });

      // In a real app with error handling:
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please try again later.',
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md p-6 md:p-8"
    >
      <h3 className="text-2xl font-semibold text-primary-800 mb-6">Get in Touch</h3>

      {status.type === 'success' ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-success-50 text-success-700 p-4 rounded-lg mb-6"
        >
          <p>{status.message}</p>
          <button
            onClick={() => setStatus({ type: 'idle', message: '' })}
            className="mt-4 text-sm font-medium text-success-700 hover:text-success-500 transition-colors"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-primary-700 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-primary-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-primary-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors"
              placeholder="Subject of your message"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-primary-700 mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors resize-none"
              placeholder="Your message here..."
            />
          </div>

          <button
            type="submit"
            disabled={status.type === 'loading'}
            className="w-full md:w-auto px-6 py-3 bg-accent-600 hover:bg-accent-700 text-white font-medium rounded-lg transition-colors disabled:bg-primary-400 disabled:cursor-not-allowed"
          >
            {status.type === 'loading' ? 'Sending...' : 'Send Message'}
          </button>

          {status.type === 'error' && (
            <p className="text-error-600 text-sm mt-2">{status.message}</p>
          )}
        </form>
      )}
    </motion.div>
  );
};

export default ContactForm;
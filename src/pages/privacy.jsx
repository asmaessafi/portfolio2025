import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const PrivacyPolicy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for our portfolio website. Learn how we collect, use, and protect your personal information."
        keywords={['privacy policy', 'data protection', 'personal information']}
        ogUrl="/privacy"
      />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8"
      >
        <h1 className="text-3xl font-bold text-primary-900 mb-6">Privacy Policy</h1>
        <div className="prose text-primary-700 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Introduction</h2>
            <p>
              This Privacy Policy explains how we collect, use, and protect your personal information when you use our website.
              We are committed to ensuring the privacy and security of your data.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Information We Collect</h2>
            <p>We collect information that you provide directly to us, including:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Name and email address when you contact us</li>
              <li>Messages and communications you send through our contact form</li>
              <li>Usage data and analytics information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">How We Use Your Information</h2>
            <p>We use the collected information to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Respond to your inquiries and communications</li>
              <li>Improve our website and services</li>
              <li>Send you updates and newsletters (with your consent)</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Data Protection</h2>
            <p>
              We implement appropriate security measures to protect your personal information against unauthorized access,
              alteration, disclosure, or destruction. Your data is stored securely and accessed only by authorized personnel.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Access your personal information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Withdraw your consent at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:asmaessafi137@gmail.com" className="text-accent-600 hover:text-accent-700">
                asmaessafi137@gmail.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The latest version will always be posted on this page,
              with the effective date clearly displayed.
            </p>
          </section>
        </div>
      </motion.div>
    </>
  );
};

export default PrivacyPolicy;
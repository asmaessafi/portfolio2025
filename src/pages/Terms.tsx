import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const TermsOfService = () => {
  return (
    <>
      <SEO
        title="Terms of Service"
        description="Terms of Service for our portfolio website. Understand the rules and guidelines for using our services."
        keywords={['terms of service', 'terms and conditions', 'user agreement']}
        ogUrl="/terms"
      />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8"
      >
        <h1 className="text-3xl font-bold text-primary-900 mb-6">Terms of Service</h1>
        <div className="prose text-primary-700 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Agreement to Terms</h2>
            <p>
              By accessing and using this website, you agree to be bound by these Terms of Service and comply
              with all applicable laws and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Use License</h2>
            <p>
              Permission is granted to temporarily view the materials (information or software) on our website for
              personal, non-commercial use only. This is the grant of a license, not a transfer of title.
            </p>
            <p className="mt-2">Under this license, you may not:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose</li>
              <li>Attempt to decompile or reverse engineer any software</li>
              <li>Remove any copyright or other proprietary notations</li>
              <li>Transfer the materials to another person</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Disclaimer</h2>
            <p>
              The materials on our website are provided on an 'as is' basis. We make no warranties, expressed or implied,
              and hereby disclaim and negate all other warranties including, without limitation, implied warranties or
              conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Limitations</h2>
            <p>
              In no event shall we or our suppliers be liable for any damages (including, without limitation, damages
              for loss of data or profit, or due to business interruption) arising out of the use or inability to use
              our website and materials.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Links</h2>
            <p>
              We have not reviewed all of the sites linked to our website and are not responsible for the contents of
              any such linked site. The inclusion of any link does not imply endorsement by us of the site. Use of any
              such linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Modifications</h2>
            <p>
              We may revise these Terms of Service at any time without notice. By using this website, you agree to be
              bound by the current version of these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-primary-800 mb-3">Contact Information</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at{' '}
              <a href="mailto:asmaessafi137@gmail.com" className="text-accent-600 hover:text-accent-700">
                asmaessafi137@gmail.com
              </a>
            </p>
          </section>
        </div>
      </motion.div>
    </>
  );
};

export default TermsOfService;
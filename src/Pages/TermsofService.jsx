import React, {useState} from "react"

function TermsofService(){

    const termsContent = `
        <h2>Welcome to Our Service</h2>
        <p>These terms of service ("Terms") govern your use of our website, products, and services (collectively, the "Service"). Please read these Terms carefully before using the Service.</p>
        
        <h3>1. Acceptance of Terms</h3>
        <p>By accessing or using the Service, you agree to be bound by these Terms. If you do not agree to all of these Terms, do not use the Service.</p>
        
        <h3>2. User Conduct</h3>
        <p>You agree not to engage in any of the following activities:...</p>
        
        <h3>3. Privacy</h3>
        <p>Your use of the Service is also governed by our Privacy Policy...</p>
        
        <h3>4. Termination</h3>
        <p>We reserve the right to terminate or suspend your access to the Service at any time without notice...</p>
        
        <h3>5. Disclaimer</h3>
        <p>The Service is provided "as is" and "as available" without any warranties...</p>
        
        <h3>6. Changes to Terms</h3>
        <p>We may revise these Terms at any time. By continuing to use the Service after any revisions, you agree to be bound by the revised Terms.</p>
        
        <p>Thank you for using our Service!</p>
    `;

    return (
        <div>
            <h1>Terms of Service</h1>
            <div dangerouslySetInnerHTML={{ __html: termsContent }} />
        </div>
    );
};
export default TermsofService;
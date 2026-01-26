import Header from "../components/Header";
import "./terms.css";
import termsBg from "../assets/terms-and-conditions.jpg"
import Footer from "../components/Footer";

const Terms = () => {
    return (
        <>
            <Header />

            <section
                className="terms-hero"
                style={{ backgroundImage: `url(${termsBg})` }}>
                <div className="terms-overlay"></div>

                <div className="container">
                    <div className="terms-hero-content">
                        <h1>Terms And Conditions</h1>
                    </div>
                </div>
            </section>
            <section className="policy-content">
                <div className="container">
                    <p>Last Updated: 12/01/2025</p>
                    <p>Effective Date: 12/01/2025</p>
                    <h2><strong>1. Introduction and Acceptance</strong></h2>
                    <h3><strong>1.1 Agreement Overview</strong></h3>
                    <p>Welcome to SwipeSingles.net ("Swipe Singles," "we," "us," or "our"), a dating platform designed to help people meet, connect, and build meaningful relationships. These Terms &amp; Conditions ("Terms," "Agreement," or "Terms of Service") constitute a legally binding agreement between you ("User," "you," or "your") and Swipe Singles.net regarding your use of our platform, website, mobile applications, and related services.</p>
                    <h3><strong>1.2 Acceptance of Terms</strong></h3>
                    <p>By accessing, downloading, installing, or using Swipe Singles in any way, you acknowledge that you have read, understood, and agree to be bound by these Terms and all applicable laws and regulations. If you do not agree to these Terms, you must not use our services and should immediately discontinue all access to our platform.</p>
                    <h3><strong>1.3 Binding Nature</strong></h3>
                    <p>These Terms create a legal agreement between you and Swipe Singles and supersede any prior agreements between us regarding the subject matter herein. Your continued use of our services constitutes ongoing acceptance of these Terms as they may be modified from time to time.</p>
                    <h3><strong>1.4 Capacity to Contract</strong></h3>
                    <p>You represent and warrant that you have the legal capacity to enter into this Agreement and that your acceptance of these Terms creates a valid and binding obligation, enforceable in accordance with its terms.</p>
                    <h2><strong>2. Definitions</strong></h2>
                    <h3><strong>2.1 Key Terms</strong></h3>
                    <ul>
                        <li>"Account" means your Swipe Singles user account, including your profile, preferences, and associated data.</li>
                        <li>"Content" means any text, images, photos, videos, audio, or other materials that you or other users upload, post, or share on our platform.</li>
                        <li>"Match" means when two users have both expressed interest in each other through our platform features.</li>
                        <li>"Platform" means the Swipe Singles website, mobile applications, and all related services and features.</li>
                        <li>"Premium Services" means paid subscription features and services offered by Swipe Singles.</li>
                        <li>"Profile" means the information and content you provide about yourself for display to other users.</li>
                        <li>"Services" means all features, functionalities, and services provided by Swipe Singles.</li>
                        <li>"User Content" means any content you create, upload, post, or share on our platform.</li>
                    </ul>
                    <h2><strong>3. Eligibility</strong></h2>
                    <h3><strong>3.1 Age Requirements</strong></h3>
                    <p>You must be at least 18 years of age to create an account or use Swipe Singles. By using our services, you represent and warrant that you are at least 18 years old. We do not knowingly collect personal information from anyone under 18 years of age.</p>
                    <h3><strong>3.2 Legal Capacity</strong></h3>
                    <p>You must have the legal capacity to enter into this Agreement under applicable law. If you are entering into this Agreement on behalf of an organization, you represent that you have the authority to bind such organization to these Terms.</p>
                    <h3><strong>3.3 Geographic Restrictions</strong></h3>
                    <p>Our services may not be available in all countries or regions. You are responsible for ensuring that your use of Swipe Singles complies with all applicable local laws and regulations.</p>
                    <h3><strong>3.4 Prohibited Users</strong></h3>
                    <p>You are not eligible to use Swipe Singles if you:</p>
                    <ul>
                        <li>Are a registered sex offender</li>
                        <li>Have been previously banned or suspended from our platform</li>
                        <li>Have been convicted of a felony or crime involving violence, sexual misconduct, or dishonesty</li>
                        <li>Are currently married or in a committed relationship (unless using our platform for friendship purposes only)</li>
                        <li>Are unable to form legally binding contracts</li>
                        <li>Are accessing our services from a jurisdiction where such access is prohibited</li>
                    </ul>
                    <h3><strong>3.5 Account Verification</strong></h3>
                    <p>We reserve the right to verify your eligibility at any time and may require additional documentation or information. Failure to provide requested verification may result in account suspension or termination.</p>
                    <h2><strong>4. Account Creation and Registration</strong></h2>
                    <h3><strong>4.1 Account Setup</strong></h3>
                    <p>To use Swipe Singles, you must create an account by providing accurate, complete, and current information. You agree to:</p>
                    <ul>
                        <li>Provide true, accurate, and complete information during registration</li>
                        <li>Maintain and update your account information to keep it accurate and current</li>
                        <li>Take responsibility for all activities under your account</li>
                        <li>Notify us immediately of any unauthorized use of your account</li>
                    </ul>
                    <h3><strong>4.2 Account Security</strong></h3>
                    <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to:</p>
                    <ul>
                        <li>Use a strong password and keep it confidential</li>
                        <li>Not share your account credentials with others</li>
                        <li>Log out of your account when finished using our services</li>
                        <li>Immediately notify us of any suspected unauthorized access</li>
                    </ul>
                    <h3><strong>4.3 Profile Information</strong></h3>
                    <p>Your profile must accurately represent you and your interests. You agree to:</p>
                    <ul>
                        <li>Use only your own photos and information</li>
                        <li>Ensure all profile information is truthful and current</li>
                        <li>Not impersonate another person or create false identities</li>
                        <li>Comply with our community guidelines for profile content</li>
                    </ul>
                    <h3><strong>4.4 One Account Per Person</strong></h3>
                    <p>You may only maintain one active account at a time. Creating multiple accounts is prohibited and may result in the suspension or termination of all associated accounts.</p>
                    <h2><strong>5. Description of Services</strong></h2>
                    <h3><strong>5.1 Core Features</strong></h3>
                    <p>Swipe Singles provides a platform for adults to meet and connect with others. Our core features include:</p>
                    <ul>
                        <li>Profile creation and customization</li>
                        <li>Browsing and discovery of other users</li>
                        <li>Matching system based on mutual interest</li>
                        <li>Messaging and communication tools</li>
                        <li>Photo and video sharing capabilities</li>
                        <li>Location-based discovery features</li>
                    </ul>
                    <h3><strong>5.2 Premium Features</strong></h3>
                    <p>We offer premium subscription services that may include:</p>
                    <ul>
                        <li>Advanced matching algorithms and filters</li>
                        <li>Extended profile features and customization options</li>
                        <li>Enhanced messaging and communication tools</li>
                        <li>Priority customer support</li>
                        <li>Ad-free experience</li>
                        <li>Additional privacy and security features</li>
                    </ul>
                    <h3><strong>5.3 Service Availability</strong></h3>
                    <p>We strive to provide continuous service availability, but we cannot guarantee uninterrupted access. Our services may be temporarily unavailable due to:</p>
                    <ul>
                        <li>Scheduled maintenance and updates</li>
                        <li>Technical difficulties or system failures</li>
                        <li>Force majeure events beyond our control</li>
                        <li>Legal or regulatory requirements</li>
                    </ul>
                    <h3><strong>5.4 Service Modifications</strong></h3>
                    <p>We reserve the right to modify, suspend, or discontinue any aspect of our services at any time, with or without notice. We will make reasonable efforts to notify users of significant changes that may affect their use of the platform.</p>
                    <h2><strong>6. User Conduct and Community Guidelines</strong></h2>
                    <h3><strong>6.1 Acceptable Use</strong></h3>
                    <p>When using Swipe Singles, you agree to:</p>
                    <ul>
                        <li>Treat other users with respect and kindness</li>
                        <li>Use our platform for its intended purpose of meeting and connecting with others</li>
                        <li>Comply with all applicable laws and regulations</li>
                        <li>Respect the privacy and personal boundaries of other users</li>
                        <li>Report inappropriate behavior or content when encountered</li>
                    </ul>
                    <h3><strong>6.2 Prohibited Conduct</strong></h3>
                    <p>You agree not to:</p>
                    <p><strong>Harassment and Abuse:</strong></p>
                    <ul>
                        <li>Harass, threaten, stalk, or intimidate other users</li>
                        <li>Engage in hate speech or discriminatory language</li>
                        <li>Send unsolicited sexual or offensive content</li>
                        <li>Continue contact after being asked to stop</li>
                    </ul>
                    <p><strong>Fraudulent Activity:</strong></p>
                    <ul>
                        <li>Create false or misleading profiles</li>
                        <li>Impersonate another person or entity</li>
                        <li>Use fake or stolen photos</li>
                        <li>Engage in catfishing or other deceptive practices</li>
                    </ul>
                    <p><strong>Illegal Activities:</strong></p>
                    <ul>
                        <li>Solicit or facilitate prostitution or escort services</li>
                        <li>Distribute illegal substances or controlled items</li>
                        <li>Engage in any illegal activity or promote illegal behavior</li>
                        <li>Violate intellectual property rights</li>
                    </ul>
                    <p><strong>Platform Misuse:</strong></p>
                    <ul>
                        <li>Spam or send repetitive messages</li>
                        <li>Use automated systems or bots</li>
                        <li>Attempt to bypass our security measures</li>
                        <li>Interfere with the normal operation of our platform</li>
                    </ul>
                    <p><strong>Commercial Activities:</strong></p>
                    <ul>
                        <li>Advertise or promote products or services without permission</li>
                        <li>Solicit money or financial information from other users</li>
                        <li>Use our platform for commercial gain without authorization</li>
                        <li>Engage in pyramid schemes or multi-level marketing</li>
                    </ul>
                    <h3><strong>6.3 Content Guidelines</strong></h3>
                    <p>All content shared on Swipe Singles must comply with our content guidelines:</p>
                    <p><strong>Prohibited Content:</strong></p>
                    <ul>
                        <li>Nudity, pornography, or sexually explicit material</li>
                        <li>Violent or graphic content</li>
                        <li>Illegal drugs or drug paraphernalia</li>
                        <li>Weapons or dangerous items</li>
                        <li>Content that promotes self-harm or suicide</li>
                        <li>Copyrighted material without permission</li>
                    </ul>
                    <p><strong>Profile Photos:</strong></p>
                    <ul>
                        <li>Must clearly show your face</li>
                        <li>Must be recent and accurate representations</li>
                        <li>Cannot include other people as the primary subject</li>
                        <li>Cannot contain promotional or commercial content</li>
                        <li>Must comply with our photo verification requirements</li>
                    </ul>
                    <h3><strong>6.4 Reporting and Enforcement</strong></h3>
                    <p>We encourage users to report violations of these guidelines. We reserve the right to:</p>
                    <ul>
                        <li>Remove content that violates our guidelines</li>
                        <li>Suspend or terminate accounts for violations</li>
                        <li>Cooperate with law enforcement when appropriate</li>
                        <li>Take any other action we deem necessary to protect our community</li>
                    </ul>
                    <h2><strong>7. Content and Intellectual Property</strong></h2>
                    <h3><strong>7.1 User Content Ownership</strong></h3>
                    <p>You retain ownership of all content you create and share on Swipe Singles. However, by posting content on our platform, you grant us certain rights as described below.</p>
                    <h3><strong>7.2 License to Swipe Singles</strong></h3>
                    <p>By posting content on Swipe Singles, you grant us a non-exclusive, royalty-free, worldwide, transferable, and sublicensable license to:</p>
                    <ul>
                        <li>Use, reproduce, distribute, and display your content</li>
                        <li>Modify, adapt, and create derivative works from your content</li>
                        <li>Promote our services using your content (subject to privacy settings)</li>
                        <li>Store and process your content on our servers</li>
                    </ul>
                    <h3><strong>7.3 Content Responsibility</strong></h3>
                    <p>You are solely responsible for your content and warrant that:</p>
                    <ul>
                        <li>You own or have the right to use all content you post</li>
                        <li>Your content does not violate any third-party rights</li>
                        <li>Your content complies with all applicable laws and our guidelines</li>
                        <li>You have obtained necessary permissions for any content featuring other people</li>
                    </ul>
                    <h3><strong>7.4 Swipe Singles Intellectual Property</strong></h3>
                    <p>Swipe Singles owns all intellectual property rights in our platform, including:</p>
                    <ul>
                        <li>Trademarks, logos, and brand elements</li>
                        <li>Software, algorithms, and proprietary technology</li>
                        <li>Platform design and user interface</li>
                        <li>Content created by Swipe Singles</li>
                    </ul>
                    <h3><strong>7.5 DMCA and Copyright</strong></h3>
                    <p>We respect intellectual property rights and comply with the Digital Millennium Copyright Act (DMCA). If you believe your copyright has been infringed, please contact us with:</p>
                    <ul>
                        <li>Description of the copyrighted work</li>
                        <li>Location of the infringing material</li>
                        <li>Your contact information</li>
                        <li>Statement of good faith belief</li>
                        <li>Statement of accuracy and authorization</li>
                    </ul>
                    <h3><strong>7.6 Content Removal</strong></h3>
                    <p>We reserve the right to remove any content that:</p>
                    <ul>
                        <li>Violates these Terms or our community guidelines</li>
                        <li>Infringes on third-party rights</li>
                        <li>Is reported by other users</li>
                        <li>We determine is inappropriate or harmful</li>
                    </ul>
                    <h2><strong>8. Privacy and Data Protection</strong></h2>
                    <h3><strong>8.1 Privacy Policy</strong></h3>
                    <p>Our collection, use, and protection of your personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference. By using our services, you consent to our privacy practices as described in the Privacy Policy.</p>
                    <h3><strong>8.2 Data Security</strong></h3>
                    <p>We implement appropriate security measures to protect your personal information, but we cannot guarantee absolute security. You acknowledge that:</p>
                    <ul>
                        <li>Internet transmissions are never completely secure</li>
                        <li>We cannot protect against all possible security threats</li>
                        <li>You use our services at your own risk regarding data security</li>
                    </ul>
                    <h3><strong>8.3 Information Sharing</strong></h3>
                    <p>We may share your information as described in our Privacy Policy and as necessary to:</p>
                    <ul>
                        <li>Provide our services to you</li>
                        <li>Comply with legal obligations</li>
                        <li>Protect our rights and the safety of our users</li>
                        <li>Facilitate business transactions</li>
                    </ul>
                    <h3><strong>8.4 Data Retention</strong></h3>
                    <p>We retain your personal information as long as necessary to provide our services and as required by law. Upon account deletion, we will delete your personal information in accordance with our Privacy Policy and applicable legal requirements.</p>
                    <h2><strong>9. Subscription Plans and Payments</strong></h2>
                    <h3><strong>9.1 Subscription Services</strong></h3>
                    <p>Swipe Singles offers various subscription plans with different features and pricing. Current subscription options and pricing are available on our website and in our mobile applications.</p>
                    <h3><strong>9.2 Payment Terms</strong></h3>
                    <p>By purchasing a subscription, you agree to:</p>
                    <ul>
                        <li>Pay all fees and charges associated with your subscription</li>
                        <li>Provide accurate and complete payment information</li>
                        <li>Maintain valid payment methods for recurring subscriptions</li>
                        <li>Pay applicable taxes and fees</li>
                    </ul>
                    <h3><strong>9.3 Recurring Billing</strong></h3>
                    <p>Most subscriptions are billed on a recurring basis (monthly, quarterly, or annually). By subscribing, you authorize us to:</p>
                    <ul>
                        <li>Charge your payment method for recurring subscription fees</li>
                        <li>Automatically renew your subscription unless canceled</li>
                        <li>Update your payment information as needed</li>
                        <li>Charge your account for any applicable taxes</li>
                    </ul>
                    <h3><strong>9.4 Price Changes</strong></h3>
                    <p>We reserve the right to change subscription prices at any time. Price changes will:</p>
                    <ul>
                        <li>Be communicated to you in advance</li>
                        <li>Apply to subsequent billing periods</li>
                        <li>Not affect your current billing period</li>
                        <li>Allow you to cancel before the increase takes effect</li>
                    </ul>
                    <h3><strong>9.5 Payment Processing</strong></h3>
                    <p>Payments are processed by third-party payment processors. We do not store your complete payment information on our servers. Payment processing is subject to the terms and conditions of our payment partners.</p>
                    <h3><strong>9.6 Billing Disputes</strong></h3>
                    <p>If you believe there is an error in your billing, please contact us immediately. We will investigate billing disputes and provide refunds or credits as appropriate.</p>
                    <h2><strong>10. Refunds and Cancellations</strong></h2>
                    <h3><strong>10.1 Cancellation Policy</strong></h3>
                    <p>You may cancel your subscription at any time through your account settings or by contacting customer support. Cancellation will:</p>
                    <ul>
                        <li>Take effect at the end of your current billing period</li>
                        <li>Prevent future charges to your payment method</li>
                        <li>Allow continued access to premium features until the end of the paid period</li>
                        <li>Not entitle you to a refund for the current billing period</li>
                    </ul>
                    <h3><strong>10.2 Refund Policy</strong></h3>
                    <p>We generally do not provide refunds for subscription fees. However, we may provide refunds in the following circumstances:</p>
                    <ul>
                        <li>Technical issues preventing use of our services</li>
                        <li>Billing errors or unauthorized charges</li>
                        <li>Violation of applicable consumer protection laws</li>
                        <li>Other circumstances at our sole discretion</li>
                    </ul>
                    <h3><strong>10.3 Refund Process</strong></h3>
                    <p>To request a refund, you must:</p>
                    <ul>
                        <li>Contact our customer support within 30 days of the charge</li>
                        <li>Provide details about the reason for the refund request</li>
                        <li>Allow us to investigate and resolve the issue</li>
                        <li>Comply with any additional requirements we may have</li>
                    </ul>
                    <h3><strong>10.4 Pro-Rated Refunds</strong></h3>
                    <p>In certain circumstances, we may provide pro-rated refunds based on the unused portion of your subscription period. This is determined at our sole discretion.</p>
                    <h3><strong>10.5 App Store Purchases</strong></h3>
                    <p>If you purchased your subscription through a mobile app store (Apple App Store, Google Play Store), refunds are subject to the policies of those platforms. You should contact the respective app store for refund requests.</p>
                    <h2><strong>11. Third-Party Services and Integrations</strong></h2>
                    <h3><strong>11.1 Third-Party Services</strong></h3>
                    <p>Swipe Singles may integrate with or use third-party services, including:</p>
                    <ul>
                        <li>Social media platforms (Facebook, Instagram, etc.)</li>
                        <li>Payment processors</li>
                        <li>Analytics and advertising services</li>
                        <li>Communication and messaging services</li>
                    </ul>
                    <h3><strong>11.2 Third-Party Terms</strong></h3>
                    <p>Your use of third-party services is subject to their respective terms of service and privacy policies. We are not responsible for third-party services and do not endorse or warrant their availability, accuracy, or reliability.</p>
                    <h3><strong>11.3 Social Media Integration</strong></h3>
                    <p>If you connect your Swipe Singles account to social media platforms, you authorize us to:</p>
                    <ul>
                        <li>Access your profile information</li>
                        <li>Import photos and other content</li>
                        <li>Display mutual connections</li>
                        <li>Post activity updates (with your permission)</li>
                    </ul>
                    <h3><strong>11.4 Data Sharing</strong></h3>
                    <p>We may share your information with third-party services as described in our Privacy Policy and as necessary to provide our services. You consent to such sharing by using our integrated features.</p>
                    <h3><strong>11.5 Third-Party Liability</strong></h3>
                    <p>We are not liable for any issues, damages, or losses arising from your use of third-party services. Any disputes with third-party services must be resolved directly with those providers.</p>
                    <h2><strong>12. Safety and Security</strong></h2>
                    <h3><strong>12.1 Safety Measures</strong></h3>
                    <p>We implement various safety measures to protect our users, including:</p>
                    <ul>
                        <li>Profile verification systems</li>
                        <li>Automated content moderation</li>
                        <li>User reporting and blocking tools</li>
                        <li>Safety tips and educational resources</li>
                    </ul>
                    <h3><strong>12.2 Background Checks</strong></h3>
                    <p>We may, but are not required to, conduct background checks on users. Any background check information is used solely for safety purposes and in accordance with applicable laws.</p>
                    <h3><strong>12.3 User Responsibility</strong></h3>
                    <p>You are responsible for your own safety when using Swipe Singles. We recommend:</p>
                    <ul>
                        <li>Meeting in public places for initial meetings</li>
                        <li>Telling friends about your plans</li>
                        <li>Trusting your instincts</li>
                        <li>Reporting suspicious behavior</li>
                    </ul>
                    <h3><strong>12.4 Safety Resources</strong></h3>
                    <p>We provide safety resources and tips to help users stay safe while using our platform. These resources are available on our website and in our mobile applications.</p>
                    <h3><strong>12.5 Limitation of Liability</strong></h3>
                    <p>While we strive to provide a safe environment, we cannot guarantee the safety of interactions between users. We are not responsible for the actions of other users or for any harm that may result from interactions on or off our platform.</p>
                    <h2><strong>13. Suspension and Termination</strong></h2>
                    <h3><strong>13.1 Termination by User</strong></h3>
                    <p>You may terminate your account at any time by:</p>
                    <ul>
                        <li>Deleting your account through your account settings</li>
                        <li>Contacting our customer support</li>
                        <li>Following the account deletion process in our Privacy Policy</li>
                    </ul>
                    <h3><strong>13.2 Termination by Swipe Singles</strong></h3>
                    <p>We may suspend or terminate your account at any time, with or without notice, for:</p>
                    <ul>
                        <li>Violation of these Terms or our community guidelines</li>
                        <li>Fraudulent or illegal activity</li>
                        <li>Abusive or harassing behavior</li>
                        <li>Creating multiple accounts</li>
                        <li>Any other reason we deem appropriate</li>
                    </ul>
                    <h3><strong>13.3 Effect of Termination</strong></h3>
                    <p>Upon termination of your account:</p>
                    <ul>
                        <li>Your profile and content will be removed from our platform</li>
                        <li>You will lose access to all premium features</li>
                        <li>Your matches and conversations will be deleted</li>
                        <li>Any remaining subscription time will be forfeited</li>
                        <li>These Terms will remain in effect for resolved matters</li>
                    </ul>
                    <h3><strong>13.4 Survival of Terms</strong></h3>
                    <p>The following sections will survive the termination of your account:</p>
                    <ul>
                        <li>Intellectual property rights</li>
                        <li>Disclaimers and limitations of liability</li>
                        <li>Indemnification obligations</li>
                        <li>Dispute resolution provisions</li>
                    </ul>
                    <h3><strong>13.5 Reinstatement</strong></h3>
                    <p>If your account is suspended, you may request reinstatement by contacting customer support. We may, at our sole discretion, reinstate your account if you can demonstrate that the violation has been resolved.</p>
                    <h2><strong>14. Disclaimers and Limitations</strong></h2>
                    <h3><strong>14.1 Service Disclaimer</strong></h3>
                    <p>Swipe Singles is provided on an "as is" and "as available" basis. We make no warranties, express or implied, regarding:</p>
                    <ul>
                        <li>The availability or reliability of our services</li>
                        <li>The accuracy or completeness of user profiles</li>
                        <li>The safety or suitability of other users</li>
                        <li>The success of any relationships formed through our platform</li>
                    </ul>
                    <h3><strong>14.2 User Interactions</strong></h3>
                    <p>We do not control the interactions between users and are not responsible for:</p>
                    <ul>
                        <li>The conduct of other users</li>
                        <li>The accuracy of user profiles or information</li>
                        <li>Any meetings or relationships that result from using our platform</li>
                        <li>Any harm that may result from user interactions</li>
                    </ul>
                    <h3><strong>14.3 Limitation of Liability</strong></h3>
                    <p>To the fullest extent permitted by law, Swipe Singles shall not be liable for:</p>
                    <ul>
                        <li>Any indirect, incidental, special, or consequential damages</li>
                        <li>Lost profits, revenue, or business opportunities</li>
                        <li>Emotional distress or personal injury</li>
                        <li>Damages resulting from user interactions or relationships</li>
                    </ul>
                    <h3><strong>14.4 Maximum Liability</strong></h3>
                    <p>Our total liability to you for all claims arising from or relating to these Terms or our services shall not exceed the amount you paid to us in the 12 months preceding the claim.</p>
                    <h3><strong>14.5 Force Majeure</strong></h3>
                    <p>We shall not be liable for any failure or delay in performance due to circumstances beyond our reasonable control, including natural disasters, acts of war, terrorism, or government actions.</p>
                    <h2><strong>15. Indemnification</strong></h2>
                    <h3><strong>15.1 User Indemnification</strong></h3>
                    <p>You agree to indemnify, defend, and hold harmless Swipe Singles, its affiliates, officers, directors, employees, and agents from and against any claims, damages, losses, liabilities, costs, and expenses (including reasonable attorneys' fees) arising from or relating to:</p>
                    <ul>
                        <li>Your use of our services</li>
                        <li>Your violation of these Terms</li>
                        <li>Your violation of any rights of another person</li>
                        <li>Your content or profile information</li>
                        <li>Your interactions with other users</li>
                    </ul>
                    <h3><strong>15.2 Defense of Claims</strong></h3>
                    <p>We reserve the right to assume the exclusive defense and control of any matter subject to indemnification by you, and you agree to cooperate with our defense of such claims.</p>
                    <h3><strong>15.3 Notice of Claims</strong></h3>
                    <p>You must promptly notify us of any potential claims or legal proceedings that may be subject to indemnification under these Terms.</p>
                    <h2><strong>16. Dispute Resolution and Arbitration</strong></h2>
                    <h3><strong>16.1 Informal Resolution</strong></h3>
                    <p>Before filing any formal dispute, you agree to first contact us to attempt to resolve the matter informally. We will work with you in good faith to resolve any disputes.</p>
                    <h3><strong>16.2 Binding Arbitration</strong></h3>
                    <p>If informal resolution is unsuccessful, any dispute arising from or relating to these Terms or our services will be resolved through binding arbitration rather than in court, except as provided below.</p>
                    <h3><strong>16.3 Arbitration Rules</strong></h3>
                    <p>Arbitration will be conducted under the rules of the American Arbitration Association (AAA) or another mutually agreed-upon arbitration service. The arbitration will be held in [Location] or another location agreed upon by the parties.</p>
                    <h3><strong>16.4 Exceptions to Arbitration</strong></h3>
                    <p>The following disputes are not subject to arbitration:</p>
                    <ul>
                        <li>Claims in small claims court</li>
                        <li>Requests for injunctive relief</li>
                        <li>Intellectual property disputes</li>
                        <li>Privacy-related claims where arbitration is prohibited by law</li>
                    </ul>
                    <h3><strong>16.5 Class Action Waiver</strong></h3>
                    <p>You agree that any arbitration will be conducted on an individual basis and not as a class action, collective action, or representative proceeding.</p>
                    <h3><strong>16.6 Arbitration Costs</strong></h3>
                    <p>Each party will bear their own arbitration costs, except that we will pay the arbitrator's fees if the arbitration costs would exceed the cost of litigation.</p>
                    <h2><strong>17. Governing Law and Jurisdiction</strong></h2>
                    <h3><strong>17.1 Governing Law</strong></h3>
                    <p>These Terms and any disputes arising from or relating to them will be governed by the laws of [State/Country], without regard to conflict of law principles.</p>
                    <h3><strong>17.2 Jurisdiction</strong></h3>
                    <p>For any disputes not subject to arbitration, the parties agree to submit to the exclusive jurisdiction of the courts located in [City, State/Country].</p>
                    <h3><strong>17.3 Venue</strong></h3>
                    <p>Any legal proceedings will be conducted in the English language and will take place in [City, State/Country].</p>
                    <h2><strong>18. Modifications to Terms</strong></h2>
                    <h3><strong>18.1 Right to Modify</strong></h3>
                    <p>We reserve the right to modify these Terms at any time. Changes will be effective upon posting the updated Terms on our website or in our mobile applications.</p>
                    <h3><strong>18.2 Notice of Changes</strong></h3>
                    <p>We will provide notice of material changes to these Terms by:</p>
                    <ul>
                        <li>Posting a notice on our website</li>
                        <li>Sending an email to your registered email address</li>
                        <li>Providing an in-app notification</li>
                        <li>Other reasonable means of communication</li>
                    </ul>
                    <h3><strong>18.3 Acceptance of Changes</strong></h3>
                    <p>Your continued use of Swipe Singles after changes to these Terms constitutes acceptance of the modified Terms. If you do not agree to the changes, you must stop using our services.</p>
                    <h3><strong>18.4 Version Control</strong></h3>
                    <p>We will maintain version control of these Terms and make previous versions available upon request.</p>
                    <h2><strong>19. General Provisions</strong></h2>
                    <h3><strong>19.1 Entire Agreement</strong></h3>
                    <p>These Terms, together with our Privacy Policy and any other policies incorporated by reference, constitute the entire agreement between you and Swipe Singles regarding your use of our services.</p>
                    <h3><strong>19.2 Severability</strong></h3>
                    <p>If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will continue in full force and effect.</p>
                    <h3><strong>19.3 Assignment</strong></h3>
                    <p>You may not assign or transfer your rights under these Terms without our prior written consent. We may assign our rights and obligations under these Terms at any time.</p>
                    <h3><strong>19.4 Waiver</strong></h3>
                    <p>Our failure to enforce any provision of these Terms does not constitute a waiver of that provision or any other provision.</p>
                    <h3><strong>19.5 No Partnership</strong></h3>
                    <p>These Terms do not create any partnership, joint venture, or agency relationship between you and Swipe Singles.</p>
                    <h3><strong>19.6 Survival</strong></h3>
                    <p>Provisions of these Terms that by their nature should survive termination will survive, including ownership provisions, warranty disclaimers, and limitations of liability.</p>
                    <h3><strong>19.7 Headings</strong></h3>
                    <p>The headings in these Terms are for convenience only and do not limit or affect the meaning of any provision.</p>
                    <h3><strong>19.8 Electronic Communications</strong></h3>
                    <p>You consent to receive communications from us electronically, including through email, in-app notifications, and website postings.</p>
                    <h3><strong>19.9 Language</strong></h3>
                    <p>These Terms are written in English. Any translations are provided for convenience only, and the English version will control in case of any conflicts.</p>
                    <h2><strong>20. Contact Information</strong></h2>
                    <h3><strong>20.1 Customer Support</strong></h3>
                    <p>For questions about these Terms or our services, please contact us:</p>
                    <p>Email: <a href="mailto:support@swipesingles.net">support@swipesingles.net</a></p>
                    <p>Phone: [Phone Number]</p>
                    <p>Address: Dubai Silicon Oasis, DDP , Building A1, Dubai, United Arab Emirates</p>
                    <p>Website: <a href="https://www.swipesingles.net/support">https://www.swipesingles.net/support</a></p>
                    <h3><strong>20.2 Legal Notices</strong></h3>
                    <p>For legal notices, including copyright claims and legal service, please contact:</p>
                    <p>Email: <a href="mailto:legal@swipesingles.net">legal@swipesingles.net</a></p>
                    <p>Address: Dubai Silicon Oasis, DDP , Building A1, Dubai, United Arab Emirates</p>
                    <h3><strong>20.3 Business Hours</strong></h3>
                    <p>Customer support is available:</p>
                    <p>Monday through Friday: 9:00 AM - 6:00 PM PST</p>
                    <p>Saturday and Sunday: 10:00 AM - 4:00 PM PST</p>
                    <h3><strong>20.4 Response Times</strong></h3>
                    <p>We strive to respond to customer inquiries within:</p>
                    <ul>
                        <li>General support: 24-48 hours</li>
                        <li>Technical issues: 24 hours</li>
                        <li>Legal matters: 5-7 business days</li>
                    </ul>
                    <p><strong>Document Information:</strong></p>
                    <p>Version: 1.0</p>
                    <p>Effective Date: 12/01/2025</p>
                    <p>Last Updated: 12/01/2025</p>
                    <p>Document Type: Terms &amp; Conditions</p>
                    <p>Important Notice: These Terms &amp; Conditions are legally binding. By using Swipe Singles, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our services. We recommend that you print or save a copy of these Terms for your records.</p>
                    <p>Swipe Singles reserves the right to update these Terms at any time. Users will be notified of significant changes and continued use of the platform constitutes acceptance of the updated Terms.</p>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Terms;
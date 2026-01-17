import Header from "../components/Header";
import "./privacy-policy.css";
import privacyBg from "../assets/about-us-banner.webp";
import Footer from "../components/Footer";

const PrivacyPolicy = () => {
    return (
        <>
            <Header />

            {/* HERO / BANNER */}
            <section
                className="policy-hero"
                style={{ backgroundImage: `url(${privacyBg})` }}
            >
                <div className="policy-overlay"></div>

                <div className="container">
                    <div className="policy-hero-content">
                        <h1>Privacy Policy</h1>
                    </div>
                </div>
            </section>

            {/* CONTENT */}
            <section className="policy-content">
                <div className="container">
                    <p>Effective Date: 12/01/2025</p>
                    <p>Last Updated: 12/01/2025</p>
                    <h2><strong>1. Introduction</strong></h2>
                    <p>swipesingles.net ("we," "us," "our," "Swipe Singles," or "the Platform") is committed to protecting your privacy and being transparent about how we collect, use, and share your personal information. This Privacy Policy explains our data practices when you use our dating platform, website, mobile applications, and related services.</p>
                    <p>We understand that dating platforms handle particularly sensitive personal information, and we take this responsibility seriously. This policy is designed to help you understand what information we collect, why we collect it, and how you can control your personal data.</p>
                    <p>By using swipesingles.net, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.</p>
                    <h2><strong>2. Scope and Application</strong></h2>
                    <p>This Privacy Policy applies to:</p>
                    <ul>
                        <li>swipesingles.net website and mobile applications</li>
                        <li>All features and services offered through our platform</li>
                        <li>Information collected through customer support interactions</li>
                        <li>Marketing communications and promotional materials</li>
                        <li>Any other services that link to this Privacy Policy</li>
                    </ul>
                    <p>This policy does not apply to:</p>
                    <ul>
                        <li>Third-party websites or services linked from our platform</li>
                        <li>Information collected by third parties independently</li>
                        <li>Data practices of our business partners (except as specifically described)</li>
                        <li>Anonymous or aggregated data that cannot identify you</li>
                    </ul>
                    <h2><strong>3. Information We Collect</strong></h2>
                    <h3><strong>3.1 Information You Provide Directly</strong></h3>
                    <p><strong>Account Registration Information:</strong></p>
                    <ul>
                        <li>Full name (first and last name)</li>
                        <li>Email address and phone number</li>
                        <li>Date of birth and age verification</li>
                        <li>Gender identity and sexual orientation</li>
                        <li>Password and security questions</li>
                        <li>Account preferences and settings</li>
                    </ul>
                    <p><strong>Profile Information:</strong></p>
                    <ul>
                        <li>Profile photos and videos</li>
                        <li>Bio and personal description</li>
                        <li>Height, weight, and physical characteristics</li>
                        <li>Education and occupation details</li>
                        <li>Interests, hobbies, and lifestyle preferences</li>
                        <li>Relationship goals and preferences</li>
                        <li>Religious and political views (optional)</li>
                        <li>Smoking and drinking preferences</li>
                        <li>Pet ownership and preferences</li>
                        <li>Family and children information</li>
                    </ul>
                    <p><strong>Enhanced Profile Features:</strong></p>
                    <ul>
                        <li>Voice recordings and audio messages</li>
                        <li>Video introductions and stories</li>
                        <li>Detailed personality assessments</li>
                        <li>Compatibility quiz responses</li>
                        <li>Lifestyle and values questionnaires</li>
                        <li>Relationship history information</li>
                    </ul>
                    <p><strong>Communication Data:</strong></p>
                    <ul>
                        <li>Messages sent and received through our platform</li>
                        <li>Voice messages and video calls</li>
                        <li>Reaction and emoji usage</li>
                        <li>Read receipts and delivery confirmations</li>
                        <li>Conversation timestamps and metadata</li>
                        <li>Payment and Subscription Information:</li>
                        <li>Credit card details and billing information</li>
                        <li>Subscription plans and purchase history</li>
                        <li>Payment method preferences</li>
                        <li>Billing address and contact information</li>
                        <li>Transaction IDs and payment confirmations</li>
                    </ul>
                    <p><strong>Identity Verification Data:</strong></p>
                    <ul>
                        <li>Government-issued photo identification</li>
                        <li>Facial recognition data for photo verification</li>
                        <li>Phone number verification codes</li>
                        <li>Social media account verification</li>
                        <li>Background check information (where legally permitted)</li>
                    </ul>
                    <p><strong>Customer Support Information:</strong></p>
                    <ul>
                        <li>Support tickets and correspondence</li>
                        <li>Feedback and survey responses</li>
                        <li>Complaint details and resolution history</li>
                        <li>Phone call recordings (with consent)</li>
                    </ul>
                    <h3><strong>3.2 Information We Collect Automatically</strong></h3>
                    <p><strong>Device and Technical Information:</strong></p>
                    <ul>
                        <li>IP address and geolocation data</li>
                        <li>Device type, model, and operating system</li>
                        <li>Browser type and version</li>
                        <li>Screen resolution and device settings</li>
                        <li>Unique device identifiers (UDID, IMEI, etc.)</li>
                        <li>Mobile carrier and network information</li>
                        <li>Time zone and language settings</li>
                    </ul>
                    <p><strong>Usage and Behavioral Data:</strong></p>
                    <ul>
                        <li>Login and logout times</li>
                        <li>Features used and frequency of use</li>
                        <li>Time spent on different sections</li>
                        <li>Swipe patterns and preferences</li>
                        <li>Search queries and filters applied</li>
                        <li>Profile views and interactions</li>
                        <li>Match and conversation success rates</li>
                        <li>App crashes and error reports</li>
                    </ul>
                    <p><strong>Location Information:</strong></p>
                    <ul>
                        <li>GPS coordinates (when location services are enabled)</li>
                        <li>Approximate location based on IP address</li>
                        <li>Location history and patterns</li>
                        <li>Check-in data (if using location-based features)</li>
                        <li>Distance calculations between users</li>
                    </ul>
                    <p><strong>Interaction Data:</strong></p>
                    <ul>
                        <li>Likes, passes, and super likes</li>
                        <li>Match history and outcomes</li>
                        <li>Block and report actions</li>
                        <li>Profile visits and views</li>
                        <li>Photo and video engagement</li>
                        <li>Message response rates and times</li>
                    </ul>
                    <h3><strong>3.3 Information from Third Parties</strong></h3>
                    <p><strong>Social Media Integration:</strong></p>
                    <ul>
                        <li>Facebook profile information and photos</li>
                        <li>Instagram photos and account details</li>
                        <li>LinkedIn professional information</li>
                        <li>Twitter handle and activity</li>
                        <li>TikTok videos and content</li>
                        <li>Spotify music preferences</li>
                        <li>Data Partners and Vendors:</li>
                        <li>Background check providers</li>
                        <li>Identity verification services</li>
                        <li>Payment processors</li>
                        <li>Analytics and advertising partners</li>
                        <li>Customer support tools</li>
                        <li>Email marketing services</li>
                    </ul>
                    <p><strong>Public Records and Databases:</strong></p>
                    <ul>
                        <li>Criminal background checks (where legally permitted)</li>
                        <li>Sex offender registry checks</li>
                        <li>Professional licensing information</li>
                        <li>Educational institution verification</li>
                        <li>Employment history verification</li>
                        <li>Referral Information:</li>
                        <li>Contact information from user referrals</li>
                        <li>Social network connections</li>
                        <li>Mutual friends and connections</li>
                        <li>Shared interests and activities</li>
                    </ul>
                    <h2><strong>4. How We Use Your Information</strong></h2>
                    <h3><strong>4.1 Core Service Provision</strong></h3>
                    <p><strong>Account Management:</strong></p>
                    <ul>
                        <li>Create and maintain your user account</li>
                        <li>Authenticate your identity and prevent fraud</li>
                        <li>Provide customer support and assistance</li>
                        <li>Process payments and manage subscriptions</li>
                        <li>Send service-related notifications and updates</li>
                    </ul>
                    <p><strong>Matching and Discovery:</strong></p>
                    <ul>
                        <li>Display your profile to potential matches</li>
                        <li>Show you potential matches based on preferences</li>
                        <li>Calculate compatibility scores and rankings</li>
                        <li>Implement advanced matching algorithms</li>
                        <li>Provide location-based match suggestions</li>
                        <li>Filter matches based on specified criteria</li>
                    </ul>
                    <p><strong>Communication Features:</strong></p>
                    <ul>
                        <li>Enable messaging between matched users</li>
                        <li>Facilitate voice and video calls</li>
                        <li>Deliver notifications for new messages</li>
                        <li>Provide translation services for international matches</li>
                        <li>Moderate conversations for safety and compliance</li>
                    </ul>
                    <p><strong>Profile Enhancement:</strong></p>
                    <ul>
                        <li>Suggest profile improvements and optimizations</li>
                        <li>Provide insights on profile performance</li>
                        <li>Recommend additional photos or information</li>
                        <li>Offer personality assessment results</li>
                        <li>Display verification badges and status</li>
                    </ul>
                    <h3><strong>4.2 Platform Improvement and Development</strong></h3>
                    <p><strong>Product Development:</strong></p>
                    <ul>
                        <li>Analyze user behavior to improve features</li>
                        <li>Develop new matching algorithms</li>
                        <li>Test new functionality and user interfaces</li>
                        <li>Optimize app performance and loading times</li>
                        <li>Identify and fix bugs and technical issues</li>
                    </ul>
                    <p><strong>Research and Analytics:</strong></p>
                    <ul>
                        <li>Conduct user experience research</li>
                        <li>Analyze usage patterns and trends</li>
                        <li>Measure feature adoption and success rates</li>
                        <li>Perform A/B testing on new features</li>
                        <li>Generate insights for product roadmap planning</li>
                    </ul>
                    <p><strong>Machine Learning and AI:</strong></p>
                    <ul>
                        <li>Train algorithms for better matching</li>
                        <li>Develop fraud detection systems</li>
                        <li>Improve photo verification accuracy</li>
                        <li>Enhance natural language processing</li>
                        <li>Optimize recommendation engines</li>
                    </ul>
                    <h3><strong>4.3 Safety and Security</strong></h3>
                    <p><strong>Fraud Prevention:</strong></p>
                    <ul>
                        <li>Detect and prevent fake profiles</li>
                        <li>Identify suspicious account activity</li>
                        <li>Monitor for spam and scam attempts</li>
                        <li>Verify user identities and photos</li>
                        <li>Implement anti-bot measures</li>
                    </ul>
                    <p><strong>User Safety:</strong></p>
                    <ul>
                        <li>Screen for registered sex offenders</li>
                        <li>Conduct background checks (where legally permitted)</li>
                        <li>Monitor conversations for inappropriate content</li>
                        <li>Investigate user reports and complaints</li>
                        <li>Implement safety features and warnings</li>
                    </ul>
                    <p><strong>Platform Security:</strong></p>
                    <ul>
                        <li>Protect against cyber attacks and data breaches</li>
                        <li>Monitor for unauthorized access attempts</li>
                        <li>Implement security controls and encryption</li>
                        <li>Conduct regular security audits</li>
                        <li>Maintain system logs for security purposes</li>
                    </ul>
                    <h3><strong>4.4 Marketing and Communication</strong></h3>
                    <p><strong>Platform Communications:</strong></p>
                    <ul>
                        <li>Send welcome messages and onboarding information</li>
                        <li>Notify about new matches and messages</li>
                        <li>Provide tips for using the platform effectively</li>
                        <li>Share updates about new features and improvements</li>
                        <li>Send security alerts and important notices</li>
                    </ul>
                    <p><strong>Marketing and Promotions:</strong></p>
                    <ul>
                        <li>Deliver targeted advertising based on interests</li>
                        <li>Send promotional emails about special offers</li>
                        <li>Personalize marketing content and recommendations</li>
                        <li>Measure advertising effectiveness</li>
                        <li>Conduct market research and surveys</li>
                    </ul>
                    <p><strong>Re-engagement:</strong></p>
                    <ul>
                        <li>Encourage inactive users to return</li>
                        <li>Suggest potential matches to re-engage users</li>
                        <li>Provide updates on missed connections</li>
                        <li>Offer special promotions for returning users</li>
                    </ul>
                    <h3><strong>4.5 Legal and Compliance</strong></h3>
                    <p><strong>Legal Obligations:</strong></p>
                    <ul>
                        <li>Comply with applicable laws and regulations</li>
                        <li>Respond to legal requests and court orders</li>
                        <li>Cooperate with law enforcement investigations</li>
                        <li>Maintain records for regulatory compliance</li>
                        <li>Implement age verification requirements</li>
                    </ul>
                    <p><strong>Terms of Service Enforcement:</strong></p>
                    <ul>
                        <li>Monitor for violations of community guidelines</li>
                        <li>Investigate reported misconduct</li>
                        <li>Implement account suspensions and bans</li>
                        <li>Maintain records of policy violations</li>
                        <li>Provide evidence in dispute resolution</li>
                    </ul>
                    <h2><strong>5. Legal Basis for Processing</strong></h2>
                    <p>We process your personal information based on the following legal grounds:</p>
                    <p><strong>Contract Performance:</strong></p>
                    <ul>
                        <li>Providing the dating service you signed up for</li>
                        <li>Processing payments and managing subscriptions</li>
                        <li>Delivering customer support</li>
                        <li>Enabling communication between users</li>
                    </ul>
                    <p><strong>Legitimate Interests:</strong></p>
                    <ul>
                        <li>Improving our platform and user experience</li>
                        <li>Preventing fraud and ensuring platform security</li>
                        <li>Conducting research and analytics</li>
                        <li>Direct marketing (subject to opt-out rights)</li>
                    </ul>
                    <p><strong>Legal Obligations:</strong></p>
                    <ul>
                        <li>Complying with applicable laws and regulations</li>
                        <li>Responding to legal requests and court orders</li>
                        <li>Implementing age verification requirements</li>
                        <li>Conducting required background checks</li>
                    </ul>
                    <p><strong>Consent:</strong></p>
                    <ul>
                        <li>Processing special categories of personal data</li>
                        <li>Location tracking for enhanced features</li>
                        <li>Marketing communications (where consent is required)</li>
                        <li>Sharing data with third parties for advertising</li>
                    </ul>
                    <p><strong>Vital Interests:</strong></p>
                    <ul>
                        <li>Protecting user safety and preventing harm</li>
                        <li>Investigating serious misconduct or illegal activity</li>
                        <li>Cooperating with law enforcement in emergencies</li>
                    </ul>
                    <h2><strong>6. Information Sharing and Disclosure</strong></h2>
                    <h3><strong>6.1 Sharing with Other Users</strong></h3>
                    <p><strong>Profile Information:</strong></p>
                    <ul>
                        <li>Basic profile details (name, age, photos, bio)</li>
                        <li>Interests and preferences</li>
                        <li>Education and occupation information</li>
                        <li>Verification status and badges</li>
                        <li>Last active status</li>
                        <li>Distance information</li>
                    </ul>
                    <p><strong>Communication:</strong></p>
                    <ul>
                        <li>Messages sent directly to other users</li>
                        <li>Voice messages and video calls</li>
                        <li>Reaction and emoji responses</li>
                        <li>Read receipts (if enabled)</li>
                    </ul>
                    <p><strong>Mutual Connections:</strong></p>
                    <ul>
                        <li>Shared social media connections</li>
                        <li>Common interests and activities</li>
                        <li>Mutual friends (if connected through social media)</li>
                    </ul>
                    <h3><strong>6.2 Service Providers and Business Partners</strong></h3>
                    <p><strong>Payment Processing:</strong></p>
                    <ul>
                        <li>Credit card processors for payment transactions</li>
                        <li>Billing and subscription management services</li>
                        <li>Fraud detection and prevention services</li>
                        <li>Financial reporting and analytics</li>
                    </ul>
                    <p><strong>Technical Services:</strong></p>
                    <ul>
                        <li>Cloud storage and hosting providers</li>
                        <li>Content delivery networks</li>
                        <li>Database management services</li>
                        <li>Security and monitoring services</li>
                        <li>Analytics and performance tracking</li>
                    </ul>
                    <p><strong>Customer Support:</strong></p>
                    <ul>
                        <li>Help desk and ticketing systems</li>
                        <li>Live chat and communication tools</li>
                        <li>Translation and localization services</li>
                        <li>Survey and feedback platforms</li>
                    </ul>
                    <p><strong>Marketing and Advertising:</strong></p>
                    <ul>
                        <li>Email marketing platforms</li>
                        <li>Social media advertising networks</li>
                        <li>Analytics and tracking services</li>
                        <li>Market research providers</li>
                    </ul>
                    <h3><strong>6.3 Legal and Regulatory Disclosure</strong></h3>
                    <p><strong>Law Enforcement:</strong></p>
                    <ul>
                        <li>Responding to valid legal requests</li>
                        <li>Cooperating with criminal investigations</li>
                        <li>Providing evidence in court proceedings</li>
                        <li>Complying with national security requirements</li>
                    </ul>
                    <p><strong>Regulatory Authorities:</strong></p>
                    <ul>
                        <li>Reporting to data protection authorities</li>
                        <li>Complying with industry regulations</li>
                        <li>Responding to regulatory inquiries</li>
                        <li>Participating in regulatory proceedings</li>
                    </ul>
                    <p><strong>Legal Proceedings:</strong></p>
                    <ul>
                        <li>Defending against legal claims</li>
                        <li>Pursuing legal action for terms violations</li>
                        <li>Providing evidence in dispute resolution</li>
                        <li>Complying with court orders and subpoenas</li>
                    </ul>
                    <h3><strong>6.4 Business Transfers</strong></h3>
                    <p><strong>Merger and Acquisition:</strong></p>
                    <ul>
                        <li>Due diligence in potential business transactions</li>
                        <li>Transfer of assets in a merger or acquisition</li>
                        <li>Restructuring or reorganization activities</li>
                        <li>Sale of business units or subsidiaries</li>
                    </ul>
                    <p><strong>Bankruptcy and Insolvency:</strong></p>
                    <ul>
                        <li>Asset liquidation proceedings</li>
                        <li>Creditor notification and payment</li>
                        <li>Court-supervised reorganization</li>
                        <li>Trustee or receiver appointment</li>
                    </ul>
                    <h3><strong>6.5 Third-Party Integration</strong></h3>
                    <p><strong>Social Media Platforms:</strong></p>
                    <ul>
                        <li>Sharing activity with connected social accounts</li>
                        <li>Displaying mutual connections and friends</li>
                        <li>Importing profile information and photos</li>
                        <li>Cross-platform messaging and notifications</li>
                    </ul>
                    <p><strong>Partner Services:</strong></p>
                    <ul>
                        <li>Integration with dating-related services</li>
                        <li>Sharing with event and activity platforms</li>
                        <li>Collaboration with relationship counseling services</li>
                        <li>Partnership with background check providers</li>
                    </ul>
                    <h2><strong>7. Data Retention</strong></h2>
                    <h3><strong>7.1 Active Account Data</strong></h3>
                    <p><strong>Profile Information:</strong></p>
                    <ul>
                        <li>Retained while your account is active</li>
                        <li>Updated automatically when you make changes</li>
                        <li>Backed up for disaster recovery purposes</li>
                        <li>Archived after account deactivation</li>
                    </ul>
                    <p><strong>Communication History:</strong></p>
                    <ul>
                        <li>Messages are stored for the duration of your account</li>
                        <li>Voice and video call logs are retained for 90 days</li>
                        <li>Conversation metadata kept for analytics purposes</li>
                        <li>Deleted messages removed from active storage</li>
                    </ul>
                    <p><strong>Usage and Behavioral Data:</strong></p>
                    <ul>
                        <li>Stored for 2 years from the last account activity</li>
                        <li>Anonymized for long-term analytics after the retention period</li>
                        <li>Raw data deleted according to retention schedule</li>
                        <li>Aggregated data may be retained indefinitely</li>
                    </ul>
                    <h3><strong>7.2 Deleted Account Data</strong></h3>
                    <p><strong>Immediate Deletion:</strong></p>
                    <ul>
                        <li>Profile information removed from public view</li>
                        <li>Active matches and conversations terminated</li>
                        <li>Payment information deleted (except for legal compliance)</li>
                        <li>Marketing preferences and communication history cleared</li>
                    </ul>
                    <p><strong>Retention for Legal Compliance:</strong></p>
                    <ul>
                        <li>Transaction records are kept for 7 years</li>
                        <li>Tax and billing information retained as required by law</li>
                        <li>Legal dispute records are kept until resolution</li>
                        <li>Fraud and security incident data retained for 5 years</li>
                    </ul>
                    <p><strong>Residual Data:</strong></p>
                    <ul>
                        <li>Cached data removed within 30 days</li>
                        <li>Backup systems purged within 90 days</li>
                        <li>Analytics data anonymized and aggregated</li>
                        <li>Security logs are maintained for audit purposes</li>
                    </ul>
                    <h3><strong>7.3 Specific Data Categories</strong></h3>
                    <p><strong>Financial Information:</strong></p>
                    <ul>
                        <li>Payment card details are deleted immediately after processing</li>
                        <li>Billing records are retained for 7 years</li>
                        <li>Subscription history is kept for customer service</li>
                        <li>Fraud detection data retained for 5 years</li>
                    </ul>
                    <p><strong>Identity Verification:</strong></p>
                    <ul>
                        <li>Government ID copies deleted after verification</li>
                        <li>Facial recognition data removed within 30 days</li>
                        <li>Background check results are kept for 1 year</li>
                        <li>Age verification records are retained as required by law</li>
                    </ul>
                    <p><strong>Location Data:</strong></p>
                    <ul>
                        <li>Precise location data retained for 1 year</li>
                        <li>Historical location patterns were kept for 2 years</li>
                        <li>Anonymized location analytics retained indefinitely</li>
                        <li>Real-time location sharing is deleted immediately after use</li>
                    </ul>
                    <h2><strong>8. Your Rights and Choices</strong></h2>
                    <h3><strong>8.1 Account Management Rights</strong></h3>
                    <p><strong>Profile Control:</strong></p>
                    <ul>
                        <li>Edit or update your profile information at any time</li>
                        <li>Add or remove photos and videos</li>
                        <li>Modify privacy settings and visibility preferences</li>
                        <li>Control who can see your profile and contact you</li>
                    </ul>
                    <p><strong>Communication Preferences:</strong></p>
                    <ul>
                        <li>Opt out of marketing emails and notifications</li>
                        <li>Manage push notification settings</li>
                        <li>Control message filtering and blocking</li>
                        <li>Set availability status and response preferences</li>
                    </ul>
                    <p><strong>Account Termination:</strong></p>
                    <ul>
                        <li>Delete your account and associated data</li>
                        <li>Download your personal data before deletion</li>
                        <li>Request permanent removal from our systems</li>
                        <li>Receive confirmation of account closure</li>
                    </ul>
                    <h3><strong>8.2 Data Access and Portability</strong></h3>
                    <p><strong>Data Access:</strong></p>
                    <ul>
                        <li>Request a copy of your personal data</li>
                        <li>Receive data in a structured, machine-readable format</li>
                        <li>Access your account activity and usage history</li>
                        <li>Review your communication and interaction data</li>
                    </ul>
                    <p><strong>Data Portability:</strong></p>
                    <ul>
                        <li>Export your profile information and photos</li>
                        <li>Download your message history and conversations</li>
                        <li>Transfer your data to another service provider</li>
                        <li>Receive your data in commonly used formats</li>
                    </ul>
                    <p><strong>Data Correction:</strong></p>
                    <ul>
                        <li>Update inaccurate or incomplete information</li>
                        <li>Correct errors in your profile or account details</li>
                        <li>Modify preferences and settings</li>
                        <li>Request manual correction of system errors</li>
                    </ul>
                    <h3><strong>8.3 Privacy and Consent Controls</strong></h3>
                    <p><strong>Consent Management:</strong></p>
                    <ul>
                        <li>Withdraw consent for optional data processing</li>
                        <li>Modify permissions for location tracking</li>
                        <li>Control third-party integrations and sharing</li>
                        <li>Manage cookie and tracking preferences</li>
                    </ul>
                    <p><strong>Privacy Settings:</strong></p>
                    <ul>
                        <li>Control profile visibility and discoverability</li>
                        <li>Manage who can contact you and how</li>
                        <li>Set location sharing preferences</li>
                        <li>Configure data sharing with third parties</li>
                    </ul>
                    <p><strong>Marketing Preferences:</strong></p>
                    <ul>
                        <li>Opt out of promotional emails and communications</li>
                        <li>Control targeted advertising and personalization</li>
                        <li>Manage social media integration and sharing</li>
                        <li>Set preferences for market research participation</li>
                    </ul>
                    <h3><strong>8.4 Complaint and Dispute Resolution</strong></h3>
                    <p><strong>Internal Complaints:</strong></p>
                    <ul>
                        <li>Submit complaints through our customer support system</li>
                        <li>Request an investigation of data processing concerns</li>
                        <li>Appeal decisions regarding account actions</li>
                        <li>Seek resolution of privacy-related disputes</li>
                    </ul>
                    <p><strong>External Authorities:</strong></p>
                    <ul>
                        <li>File complaints with data protection authorities</li>
                        <li>Contact consumer protection agencies</li>
                        <li>Report violations to regulatory bodies</li>
                        <li>Seek legal remedies for privacy violations</li>
                    </ul>
                    <h2><strong>9. Security and Protection</strong></h2>
                    <h3><strong>9.1 Technical Security Measures</strong></h3>
                    <p><strong>Data Encryption:</strong></p>
                    <ul>
                        <li>End-to-end encryption for sensitive communications</li>
                        <li>AES-256 encryption for data at rest</li>
                        <li>TLS 1.3 for data in transit</li>
                        <li>Regular encryption key rotation and management</li>
                    </ul>
                    <p><strong>Access Controls:</strong></p>
                    <ul>
                        <li>Multi-factor authentication for admin access</li>
                        <li>Role-based access controls for employees</li>
                        <li>Regular access reviews and audits</li>
                        <li>Automated access logging and monitoring</li>
                    </ul>
                    <p><strong>Infrastructure Security:</strong></p>
                    <ul>
                        <li>Secure cloud hosting with certified providers</li>
                        <li>Regular security updates and patches</li>
                        <li>Intrusion detection and prevention systems</li>
                        <li>24/7 security monitoring and incident response</li>
                    </ul>
                    <p><strong>Application Security:</strong></p>
                    <ul>
                        <li>Regular security code reviews and testing</li>
                        <li>Vulnerability assessments and penetration testing</li>
                        <li>Secure development lifecycle practices</li>
                        <li>Bug bounty programs for security research</li>
                    </ul>
                    <h3><strong>9.2 Operational Security Measures</strong></h3>
                    <p><strong>Employee Training:</strong></p>
                    <ul>
                        <li>Regular privacy and security training programs</li>
                        <li>Background checks for employees with data access</li>
                        <li>Confidentiality agreements and privacy policies</li>
                        <li>Incident response training and procedures</li>
                    </ul>
                    <p><strong>Vendor Management:</strong></p>
                    <ul>
                        <li>Due diligence on third-party service providers</li>
                        <li>Contractual privacy and security requirements</li>
                        <li>Regular audits of vendor security practices</li>
                        <li>Incident reporting and response coordination</li>
                    </ul>
                    <p><strong>Business Continuity:</strong></p>
                    <ul>
                        <li>Regular data backups and disaster recovery testing</li>
                        <li>Redundant systems and failover procedures</li>
                        <li>Business continuity and incident response plans</li>
                        <li>Insurance coverage for data breaches and cyber incidents</li>
                    </ul>
                    <h3><strong>9.3 User Security Features</strong></h3>
                    <p><strong>Account Security:</strong></p>
                    <ul>
                        <li>Strong password requirements and recommendations</li>
                        <li>Two-factor authentication options</li>
                        <li>Login alerts and suspicious activity notifications</li>
                        <li>Account lockout and recovery procedures</li>
                    </ul>
                    <p><strong>Profile Protection:</strong></p>
                    <ul>
                        <li>Photo verification and authenticity checks</li>
                        <li>Reporting and blocking tools for harassment</li>
                        <li>Privacy controls and visibility settings</li>
                        <li>Safe messaging and communication features</li>
                    </ul>
                    <p><strong>Safety Education:</strong></p>
                    <ul>
                        <li>Safety tips and best practices for online dating</li>
                        <li>Warning signs of fraud and scam attempts</li>
                        <li>Guidelines for safe meeting and communication</li>
                        <li>Resources for reporting and getting help</li>
                    </ul>
                    <h2><strong>10. International Data Transfers</strong></h2>
                    <h3><strong>10.1 Transfer Mechanisms</strong></h3>
                    <p><strong>Adequacy Decisions:</strong></p>
                    <ul>
                        <li>Transfers to countries with adequate data protection laws</li>
                        <li>Reliance on official adequacy decisions by regulatory authorities</li>
                        <li>Regular monitoring of adequacy status changes</li>
                        <li>Alternative transfer mechanisms when adequacy is withdrawn</li>
                    </ul>
                    <p><strong>Standard Contractual Clauses:</strong></p>
                    <ul>
                        <li>Use of approved standard contractual clauses</li>
                        <li>Supplementary measures for high-risk transfers</li>
                        <li>Regular review and updates of contractual terms</li>
                        <li>Dispute resolution and remedies for data subjects</li>
                    </ul>
                    <p><strong>Binding Corporate Rules:</strong></p>
                    <ul>
                        <li>Internal data transfer policies and procedures</li>
                        <li>Binding commitments for data protection standards</li>
                        <li>Regular audits and compliance monitoring</li>
                        <li>Enforcement mechanisms and penalties</li>
                    </ul>
                    <h3><strong>10.2 Transfer Locations</strong></h3>
                    <p><strong>Primary Data Processing:</strong></p>
                    <ul>
                        <li>United States (primary servers and operations)</li>
                        <li>European Union (EU/EEA users)</li>
                        <li>Canada (backup and disaster recovery)</li>
                        <li>Australia (regional operations)</li>
                    </ul>
                    <p><strong>Third-Party Processors:</strong></p>
                    <ul>
                        <li>Cloud storage providers in multiple jurisdictions</li>
                        <li>Payment processors in various countries</li>
                        <li>Analytics and advertising partners globally</li>
                        <li>Customer support services in multiple locations</li>
                    </ul>
                    <p><strong>Safeguards and Protections:</strong></p>
                    <ul>
                        <li>Contractual protections for all international transfers</li>
                        <li>Regular assessment of transfer risks and safeguards</li>
                        <li>Implementation of additional security measures</li>
                        <li>Monitoring of political and legal developments</li>
                    </ul>
                    <h3><strong>10.3 Transfer Impact Assessments</strong></h3>
                    <p><strong>Risk Evaluation:</strong></p>
                    <ul>
                        <li>Assessment of risks in destination countries</li>
                        <li>Evaluation of local laws and government access</li>
                        <li>Analysis of practical safeguards and protections</li>
                        <li>Regular review and updating of assessments</li>
                    </ul>
                    <p><strong>Mitigation Measures:</strong></p>
                    <ul>
                        <li>Technical measures to protect transferred data</li>
                        <li>Contractual protections and legal safeguards</li>
                        <li>Organizational measures and access controls</li>
                        <li>Monitoring and incident response procedures</li>
                    </ul>
                    <h2><strong>11. Cookies and Tracking Technologies</strong></h2>
                    <h3><strong>11.1 Types of Cookies and Tracking</strong></h3>
                    <p><strong>Essential Cookies:</strong></p>
                    <ul>
                        <li>Session management and authentication</li>
                        <li>Security and fraud prevention</li>
                        <li>Basic functionality and user preferences</li>
                        <li>Load balancing and performance optimization</li>
                    </ul>
                    <p><strong>Analytics Cookies:</strong></p>
                    <ul>
                        <li>Usage statistics and performance metrics</li>
                        <li>User behavior analysis and insights</li>
                        <li>Feature adoption and success measurement</li>
                        <li>A/B testing and optimization</li>
                    </ul>
                    <p><strong>Advertising Cookies:</strong></p>
                    <ul>
                        <li>Targeted advertising and personalization</li>
                        <li>Conversion tracking and attribution</li>
                        <li>Cross-platform and cross-device linking</li>
                        <li>Audience segmentation and profiling</li>
                    </ul>
                    <p><strong>Third-Party Cookies:</strong></p>
                    <ul>
                        <li>Social media integration and sharing</li>
                        <li>External analytics and measurement</li>
                        <li>Advertising networks and exchanges</li>
                        <li>Customer support and communication tools</li>
                    </ul>
                    <h3><strong>11.2 Cookie Management</strong></h3>
                    <p><strong>Browser Controls:</strong></p>
                    <ul>
                        <li>Instructions for managing cookies in different browsers</li>
                        <li>Options for blocking or deleting cookies</li>
                        <li>Private browsing and incognito modes</li>
                        <li>Third-party cookie blocking settings</li>
                    </ul>
                    <p><strong>Platform Controls:</strong></p>
                    <ul>
                        <li>Cookie preference center and management tools</li>
                        <li>Granular controls for different cookie types</li>
                        <li>Opt-out options for non-essential cookies</li>
                        <li>Regular prompts for consent renewal</li>
                    </ul>
                    <p><strong>Mobile App Tracking:</strong></p>
                    <ul>
                        <li>Advertising identifier management (IDFA, GAID)</li>
                        <li>App tracking transparency controls</li>
                        <li>Location services and permissions</li>
                        <li>Push notification preferences</li>
                    </ul>
                    <h3><strong>11.3 Alternative Tracking Technologies</strong></h3>
                    <p><strong>Web Beacons and Pixels:</strong></p>
                    <ul>
                        <li>Email open and click tracking</li>
                        <li>Web page analytics and measurement</li>
                        <li>Advertising conversion tracking</li>
                        <li>Social media integration and sharing</li>
                    </ul>
                    <p><strong>Device Fingerprinting:</strong></p>
                    <ul>
                        <li>Browser and device characteristic collection</li>
                        <li>Fraud detection and prevention</li>
                        <li>User authentication and security</li>
                        <li>Analytics and performance measurement</li>
                    </ul>
                    <p><strong>Local Storage:</strong></p>
                    <ul>
                        <li>HTML5 local storage and session storage</li>
                        <li>Application cache and offline functionality</li>
                        <li>User preferences and settings</li>
                        <li>Performance optimization and caching</li>
                    </ul>
                    <h2><strong>12. Third-Party Services</strong></h2>
                    <h3><strong>12.1 Integrated Services</strong></h3>
                    <p><strong>Social Media Platforms:</strong></p>
                    <ul>
                        <li>Facebook login and profile integration</li>
                        <li>Instagram photo importing and sharing</li>
                        <li>LinkedIn professional information</li>
                        <li>Twitter handle and activity display</li>
                    </ul>
                    <p><strong>Payment Processors:</strong></p>
                    <ul>
                        <li>Credit card processing and billing</li>
                        <li>Alternative payment methods (PayPal, Apple Pay)</li>
                        <li>Fraud detection and prevention</li>
                        <li>Subscription management and recurring billing</li>
                    </ul>
                    <p><strong>Communication Services:</strong></p>
                    <ul>
                        <li>Video calling and conferencing</li>
                        <li>Voice messaging and recording</li>
                        <li>Translation and localization</li>
                        <li>Push notification delivery</li>
                    </ul>
                    <p><strong>Analytics and Advertising:</strong></p>
                    <ul>
                        <li>Usage analytics and measurement</li>
                        <li>Advertising networks and exchanges</li>
                        <li>Marketing automation and email</li>
                        <li>Customer support and help desk</li>
                    </ul>
                    <h3><strong>12.2 Third-Party Privacy Practices</strong></h3>
                    <p><strong>Data Sharing:</strong></p>
                    <ul>
                        <li>Limited data sharing based on specific purposes</li>
                        <li>Contractual protections and privacy requirements</li>
                        <li>Regular audits and compliance monitoring</li>
                        <li>User consent and opt-out mechanisms</li>
                    </ul>
                    <p><strong>Independent Privacy Policies:</strong></p>
                    <ul>
                        <li>Each third party has its own privacy policy</li>
                        <li>Users should review third-party policies separately</li>
                        <li>We are not responsible for third-party practices</li>
                        <li>We provide links to relevant privacy policies</li>
                    </ul>
                    <p><strong>Data Processing Agreements:</strong></p>
                    <ul>
                        <li>Formal agreements with all data processors</li>
                        <li>Specific instructions for data processing</li>
                        <li>Security and confidentiality requirements</li>
                        <li>Incident reporting and response procedures</li>
                    </ul>
                    <h3><strong>12.3 Third-Party Opt-Out</strong></h3>
                    <p><strong>Advertising Networks:</strong></p>
                    <ul>
                        <li>Industry opt-out tools and platforms</li>
                        <li>Network-specific opt-out mechanisms</li>
                        <li>Browser-based tracking protection</li>
                        <li>Mobile advertising identifier controls</li>
                    </ul>
                    <p><strong>Analytics Services:</strong></p>
                    <ul>
                        <li>Google Analytics opt-out browser add-on</li>
                        <li>Platform-specific opt-out options</li>
                        <li>Privacy-focused analytics alternatives</li>
                        <li>User consent and preference management</li>
                    </ul>
                    <p><strong>Social Media Integration:</strong></p>
                    <ul>
                        <li>Disconnecting linked social accounts</li>
                        <li>Limiting social media data sharing</li>
                        <li>Managing cross-platform tracking</li>
                        <li>Controlling social media advertising</li>
                    </ul>
                    <h2><strong>13. Age Requirements and Minors</strong></h2>
                    <h3><strong>13.1 Age Verification</strong></h3>
                    <p><strong>Minimum Age Requirements:</strong></p>
                    <ul>
                        <li>Users must be at least 18 years old</li>
                        <li>Additional verification for users under 21</li>
                        <li>Regular age verification checks and audits</li>
                        <li>Immediate account suspension for underage users</li>
                    </ul>
                    <p><strong>Verification Methods:</strong></p>
                    <ul>
                        <li>Government-issued ID verification</li>
                        <li>Credit card and payment method verification</li>
                        <li>Social media account age verification</li>
                        <li>Third-party age verification services</li>
                    </ul>
                    <p><strong>Ongoing Monitoring:</strong></p>
                    <ul>
                        <li>Regular screening for underage users</li>
                        <li>User reporting and flagging mechanisms</li>
                        <li>Automated detection of age-related indicators</li>
                        <li>Immediate response to age-related concerns</li>
                    </ul>
                    <h3><strong>13.2 Protection of Minors</strong></h3>
                    <p><strong>Immediate Response:</strong></p>
                    <ul>
                        <li>Immediate account termination for underage users</li>
                        <li>Deletion of all personal data and communications</li>
                        <li>Reporting to the appropriate authorities when required</li>
                        <li>Cooperation with law enforcement investigations</li>
                    </ul>
                    <p><strong>Prevention Measures:</strong></p>
                    <ul>
                        <li>Age verification during the registration process</li>
                        <li>Regular monitoring and screening procedures</li>
                        <li>User education about age requirements</li>
                        <li>Clear terms of service and community guidelines</li>
                    </ul>
                    <p><strong>Reporting and Compliance:</strong></p>
                    <ul>
                        <li>Reporting mechanisms for suspected underage users</li>
                        <li>Compliance with child protection laws</li>
                        <li>Cooperation with regulatory authorities</li>
                        <li>Regular training for staff on child protection</li>
                    </ul>
                    <h3><strong>13.3 Parental Rights</strong></h3>
                    <p><strong>Parental Notification:</strong></p>
                    <ul>
                        <li>Notification procedures for discovered underage users</li>
                        <li>Information about account termination and data deletion</li>
                        <li>Resources for parents and guardians</li>
                        <li>Guidance on monitoring and protection</li>
                    </ul>
                    <p><strong>Data Requests:</strong></p>
                    <ul>
                        <li>Processing of parental requests for child data</li>
                        <li>Verification of parental authority and relationship</li>
                        <li>Providing information about data collection and use</li>
                        <li>Assistance with account recovery and access</li>
                    </ul>
                    <h2><strong>14. Location-Specific Rights</strong></h2>
                    <h3><strong>14.1 European Union (GDPR)</strong></h3>
                    <p><strong>Data Subject Rights:</strong></p>
                    <ul>
                        <li>Right to access personal data and processing information</li>
                        <li>Right to rectification of inaccurate or incomplete data</li>
                        <li>Right to erasure (right to be forgotten)</li>
                        <li>Right to restriction of processing</li>
                        <li>Right to data portability</li>
                        <li>Right to object to processing</li>
                        <li>Rights related to automated decision-making and profiling</li>
                    </ul>
                    <p><strong>Legal Basis and Consent:</strong></p>
                    <ul>
                        <li>Clear legal basis for all data processing activities</li>
                        <li>Explicit consent for sensitive personal data</li>
                        <li>Ability to withdraw consent at any time</li>
                        <li>Consent records and documentation</li>
                    </ul>
                    <p><strong>Data Protection Officer:</strong></p>
                    <ul>
                        <li>Designated Data Protection Officer (DPO)</li>
                        <li>Contact information for data protection inquiries</li>
                        <li>Independent advice and guidance on data protection</li>
                        <li>Monitoring of GDPR compliance and implementation</li>
                    </ul>
                    <p><strong>Supervisory Authority:</strong></p>
                    <ul>
                        <li>Right to lodge complaints with supervisory authorities</li>
                        <li>Contact information for relevant supervisory authorities</li>
                        <li>Cooperation with supervisory authority investigations</li>
                        <li>Implementation of supervisory authority decisions</li>
                    </ul>
                    <h3><strong>14.2 California (CCPA/CPRA)</strong></h3>
                    <p><strong>Consumer Rights:</strong></p>
                    <ul>
                        <li>Right to know about personal information collection and use</li>
                        <li>Right to delete personal information</li>
                        <li>Right to correct inaccurate personal information</li>
                        <li>Right to opt out of the sale or sharing of personal information</li>
                        <li>Right to limit the use of sensitive personal information</li>
                        <li>Right to non-discrimination for exercising privacy rights</li>
                    </ul>
                    <p><strong>Categories of Personal Information:</strong></p>
                    <ul>
                        <li>Detailed categories of personal information collected</li>
                        <li>Sources of personal information collection</li>
                        <li>Business purposes for collecting personal information</li>
                        <li>Third parties with whom personal information is shared</li>
                    </ul>
                    <p><strong>Sale and Sharing of Personal Information:</strong></p>
                    <ul>
                        <li>Clear disclosure of personal information sales or sharing</li>
                        <li>Opt-out mechanisms for sales and sharing</li>
                        <li>Respect for global privacy control signals</li>
                        <li>Regular auditing of sales and sharing practices</li>
                    </ul>
                    <p><strong>Sensitive Personal Information:</strong></p>
                    <ul>
                        <li>Special protections for sensitive personal information</li>
                        <li>Limited use and disclosure of sensitive information</li>
                        <li>Opt-out rights for sensitive information processing</li>
                        <li>Enhanced security measures for sensitive data</li>
                    </ul>
                    <h3><strong>14.3 Other Jurisdictions</strong></h3>
                    <p><strong>Canada (PIPEDA):</strong></p>
                    <ul>
                        <li>Consent requirements for personal information collection</li>
                        <li>Right to access and correct personal information</li>
                        <li>Privacy breach notification requirements</li>
                        <li>Complaint procedures and dispute resolution</li>
                    </ul>
                    <p><strong>Australia (Privacy Act):</strong></p>
                    <ul>
                        <li>Australian Privacy Principles compliance</li>
                        <li>Notifiable data breach requirements</li>
                        <li>Individual rights to access and correct information</li>
                        <li>Complaint and dispute resolution procedures</li>
                    </ul>
                    <p><strong>Brazil (LGPD):</strong></p>
                    <ul>
                        <li>Legal basis for personal data processing</li>
                        <li>Data subject rights and request procedures</li>
                        <li>Data protection officer requirements</li>
                        <li>Supervisory authority cooperation</li>
                    </ul>
                    <p><strong>United Kingdom (UK GDPR):</strong></p>
                    <ul>
                        <li>Similar rights and protections as EU GDPR</li>
                        <li>Information Commissioner's Office (ICO) oversight</li>
                        <li>Brexit-specific transfer and adequacy arrangements</li>
                        <li>UK-specific guidance and requirements</li>
                    </ul>
                    <h2><strong>15. Changes to This Policy</strong></h2>
                    <h3><strong>15.1 Policy Updates</strong></h3>
                    <p><strong>Regular Review:</strong></p>
                    <ul>
                        <li>Annual review of privacy policy and practices</li>
                        <li>Updates to reflect changes in data processing</li>
                        <li>Compliance with new laws and regulations</li>
                        <li>Incorporation of user feedback and concerns</li>
                    </ul>
                    <p><strong>Notification of Changes:</strong></p>
                    <ul>
                        <li>Email notification of significant policy changes</li>
                        <li>In-app notifications and alerts</li>
                        <li>Website banner and announcement</li>
                        <li>Social media and communication channel updates</li>
                    </ul>
                    <p><strong>Types of Changes:</strong></p>
                    <ul>
                        <li>Material changes affecting user rights or data use</li>
                        <li>Technical updates and clarifications</li>
                        <li>Legal and regulatory compliance updates</li>
                        <li>New feature and service additions</li>
                    </ul>
                    <h3><strong>15.2 User Response to Changes</strong></h3>
                    <p><strong>Continued Use:</strong></p>
                    <ul>
                        <li>Continued use of services constitutes acceptance</li>
                        <li>Clear explanation of changes and implications</li>
                        <li>Opportunity to review changes before acceptance</li>
                        <li>Contact information for questions and concerns</li>
                    </ul>
                    <p><strong>Opt-Out Options:</strong></p>
                    <ul>
                        <li>Right to discontinue service if disagreeing with changes</li>
                        <li>Account deletion and data removal options</li>
                        <li>Export of personal data before account closure</li>
                        <li>Refund policies for subscription services</li>
                    </ul>
                    <p><strong>Granular Consent:</strong></p>
                    <ul>
                        <li>Separate consent for new data processing activities</li>
                        <li>Opt-in requirements for sensitive data processing</li>
                        <li>Ability to accept some changes while opting out of others</li>
                        <li>Clear explanation of consequences for partial acceptance</li>
                    </ul>
                    <h3><strong>15.3 Version Control</strong></h3>
                    <p><strong>Version History:</strong></p>
                    <ul>
                        <li>Maintenance of previous policy versions</li>
                        <li>Clear dating and version numbering</li>
                        <li>Archive of historical policy changes</li>
                        <li>Comparison tools for identifying changes</li>
                    </ul>
                    <p><strong>Effective Dates:</strong></p>
                    <ul>
                        <li>Clear effective dates for policy changes</li>
                        <li>Transition periods for significant changes</li>
                        <li>Grandfathering provisions for existing users</li>
                        <li>Implementation timelines for new requirements</li>
                    </ul>
                    <h2><strong>16. Contact Information</strong></h2>
                    <h3><strong>16.1 General Privacy Inquiries</strong></h3>
                    <p>Email: <a href="mailto:privacy@swipesingles.net">privacy@swipesingles.net</a></p>
                    <p>Response Time: 48 hours for general inquiries</p>
                    <p>Languages: English, Spanish, French, German</p>
                    <p>Office Hours: Monday-Friday, 9 AM - 6 PM PST</p>
                    <p>Mailing Address: Dubai Silicon Oasis, DDP, Building A1, Dubai, United Arab Emirates</p>
                    <p>swipesingles.net Privacy Team</p>
                    <h3><strong>16.2 Data Subject Requests</strong></h3>
                    <p>Email: <a href="mailto:datarequests@swipesingles.net">datarequests@swipesingles.net</a></p>
                    <p>Response Time: 30 days (may be extended to 60 days for complex requests)</p>
                    <p>Required Information:</p>
                    <p>Full name and email address associated with the account</p>
                    <p>Specific request type (access, deletion, correction, etc.)</p>
                    <p>Proof of identity (government-issued ID)</p>
                    <p>Detailed description of the request</p>
                    <p>Request Portal: [Online portal URL for data subject requests]</p>
                    <p>Phone: [Phone number for urgent data protection matters]</p>
                    <p>Fax: [Fax number for formal legal requests]</p>
                    <h3><strong>16.3 Security Incident Reporting</strong></h3>
                    <p>Email: security@swipesingles.net</p>
                    <p>Emergency Phone: [24/7 emergency phone number]</p>
                    <p>Response Time: Immediate acknowledgment, full response within 24 hours</p>
                    <p>Encryption: PGP key available for sensitive communications</p>
                    <p>What to Report:</p>
                    <ul>
                        <li>Suspected data breaches or security incidents</li>
                        <li>Unauthorized access to accounts or data</li>
                        <li>Phishing attempts or fraudulent communications</li>
                        <li>System vulnerabilities or security concerns</li>
                    </ul>
                    <h3><strong>16.4 Legal and Compliance</strong></h3>
                    <p>Email: <a href="mailto:legal@swipesingles.net">legal@swipesingles.net</a></p>
                    <p>Response Time: 5 business days for legal requests</p>
                    <p><strong>Legal Requests:</strong></p>
                    <ul>
                        <li>Subpoenas and court orders</li>
                        <li>Law enforcement requests</li>
                        <li>Regulatory investigations</li>
                        <li>Compliance audits and assessments</li>
                    </ul>
                    <h3><strong>16.5 Data Protection Officer</strong></h3>
                    <p>Email: dpo@swipesingles.net</p>
                    <p>Response Time: 10 business days for DPO-specific matters</p>
                    <p>Office Hours: Monday-Friday, 10 AM - 4 PM CET</p>
                    <p>DPO Responsibilities:</p>
                    <p>Data protection advice and guidance</p>
                    <p>GDPR compliance monitoring</p>
                    <p>Supervisory authority liaison</p>
                    <p>Data protection impact assessments</p>
                    <p>Document Information:</p>
                    <p>Version: 3.0</p>
                    <p>Document Owner: Privacy Team</p>
                    <p>This privacy policy is a living document that will continue to evolve as our services and legal requirements change. We encourage users to review it regularly and contact us with any questions or concerns.</p>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default PrivacyPolicy;

# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UiBasics.spec.js >>  Context Playwright Test
- Location: tests\UiBasics.spec.js:27:6

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Google"
Received: "Cloud HR Software India | Payroll, Attendance & HRMS | MyWorkMyDay"

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    10 × locator resolved to <html lang="en">…</html>
       - unexpected value "Cloud HR Software India | Payroll, Attendance & HRMS | MyWorkMyDay"
  - Target page, context or browser has been closed

```

```yaml
- text: Your HR, simplified. See how easy workforce management can be— get your free demo today.
- navigation:
  - link "MyWorkMyDay logo":
    - /url: /#home
    - img "MyWorkMyDay logo"
  - link "About Us":
    - /url: /about
  - button "Features":
    - text: Features
    - img
  - link "Pricing":
    - /url: /pricing
  - link "Book a Demo":
    - /url: /contact
- main:
  - region "Cloud HR software to manage attendance, leave, payroll and hiring in one place.":
    - text: HRMS for Indian businesses
    - heading "Cloud HR software to manage attendance, leave, payroll and hiring in one place." [level=1]
    - heading "Built for growing Indian businesses that need complete HR software without enterprise complexity or enterprise pricing." [level=3]
    - paragraph:
      - img
      - text: Setup support included
    - paragraph:
      - img
      - text: Live in under 2 weeks
    - paragraph:
      - img
      - text: No setup fee
    - text: Work Email *
    - img
    - textbox "Work Email *":
      - /placeholder: name@company.com
    - text: I want to streamline
    - img
    - combobox "Select a goal"
    - text: Company Size
    - img
    - combobox "Select company size"
    - button "Book a Demo":
      - text: Book a Demo
      - img
    - paragraph:
      - img
      - text: Attendance
    - paragraph:
      - img
      - text: Leave
    - paragraph:
      - img
      - text: Payroll
    - paragraph:
      - img
      - text: Hiring
    - paragraph:
      - img
      - text: Employee Management
    - paragraph:
      - img
      - text: Mobile
    - img "MyWorkMyDay workforce dashboard"
  - text: Business clarity starts with people
  - heading "Trusted by growing Indian businesses to manage everyday HR." [level=2]
  - paragraph: A complete suite of tools built to work together seamlessly in one unified ecosystem.
  - img "ThinkSys logo"
  - img "VEDASecure logo"
  - img "CloudForestX logo"
  - img "FractionalQA logo"
  - img "Radiate logo"
  - heading "5,000+" [level=3]
  - text: Active Users
  - heading "99.9%" [level=3]
  - text: Payroll Accuracy
  - heading "Trusted Across" [level=3]
  - text: Multiple Industries
  - heading "PF, ESIC, PT, GST" [level=3]
  - text: Indian Statutory Compliance
  - heading "Your HR team is doing data entry, not HR." [level=2]
  - paragraph: Attendance sits in one spreadsheet. Leave balances in another. Payroll gets rebuilt from both every month, and every month something doesn't reconcile.
  - paragraph: The individual files aren't the problem. The gaps between them are.
  - heading "Everything your HR team needs to run daily tasks." [level=2]
  - paragraph: From employee records and attendance to payroll and hiring, MyWorkMyDay brings the HR processes your team uses every day into one platform.
  - text: Core HR
  - heading "Keep every employee record in one place." [level=3]
  - paragraph: Manage employee information, organisation structures, departments, designations, locations, documents, roles and permissions without maintaining separate employee files.
  - list "Keep every employee record in one place. capabilities":
    - listitem: Employee Directory
    - listitem: Organisation Structure
    - listitem: Documents
    - listitem: Roles & Permissions
  - link "Explore Core HR":
    - /url: /features/workforce-management
  - text: Attendance, Leave & Shifts
  - heading "Manage how, when and where your people work." [level=3]
  - paragraph: Track attendance across office, field and shift-based teams using web, mobile, GPS, geofencing and biometric devices.
  - paragraph: Manage shifts, weekly offs, leave plans, remote work and regularisation around the way your teams actually operate.
  - list "Manage how, when and where your people work. capabilities":
    - listitem: Attendance
    - listitem: GPS
    - listitem: Geofencing
    - listitem: Biometric
    - listitem: Leave
    - listitem: Shifts
  - link "Explore Attendance & Leave":
    - /url: /features/workforce-management
  - text: Payroll
  - heading "Bring your workforce data into payroll." [level=3]
  - paragraph: Approved attendance, leave and employee changes flow straight into payroll instead of being rebuilt at month-end.
  - paragraph: Manage salary structures, payroll calculations, payslips, statutory deductions and Full & Final settlement in the same system.
  - list "Bring your workforce data into payroll. capabilities":
    - listitem: Payroll
    - listitem: TDS
    - listitem: EPF
    - listitem: ESI
    - listitem: PT
    - listitem: Payslips
    - listitem: F&F
  - link "Explore Payroll":
    - /url: /features/payroll-employee-finance
  - text: Recruitment & Hiring
  - heading "From candidate to employee, without starting over." [level=3]
  - paragraph: Manage jobs, candidates, offers and preboarding, then move successful hires into the employee system when they join.
  - list "From candidate to employee, without starting over. capabilities":
    - listitem: Jobs
    - listitem: Candidates
    - listitem: Offers
    - listitem: Preboarding
    - listitem: Employee Conversion
  - link "Explore Hiring":
    - /url: /features/performance-talent-management
  - text: Employee Self-Service
  - heading "Give employees and managers more control." [level=3]
  - paragraph: Employees handle routine HR actions themselves. Managers review and approve only what needs their attention.
  - list "Give employees and managers more control. capabilities":
    - listitem: Self-Service
    - listitem: Helpdesk
    - listitem: Regularisation
    - listitem: Payslips
    - listitem: Approvals
    - listitem: Notifications
  - link "Explore Employee Self-Service":
    - /url: /features/communication-support
  - heading "Why teams switch." [level=2]
  - paragraph
  - paragraph: Other HRMS
  - paragraph: Bundled packages force you to pay for unused features
  - text: VS
  - paragraph:
    - text: MyWorkMyDay
    - img
  - paragraph: Modular design – pay only for what you use and scale as you grow
  - paragraph: Other HRMS
  - paragraph: Basic payroll with limited compliance
  - text: VS
  - paragraph:
    - text: MyWorkMyDay
    - img
  - paragraph: Enterprise-grade payroll with deep Indian compliance
  - paragraph: Other HRMS
  - paragraph: Limited employee records
  - text: VS
  - paragraph:
    - text: MyWorkMyDay
    - img
  - paragraph: "Employee financial ecosystem: salary transactions, advances, and reimbursements"
  - paragraph: Other HRMS
  - paragraph: Restricted access
  - text: VS
  - paragraph:
    - text: MyWorkMyDay
    - img
  - paragraph: Real time workforce insights for managers, HR, and leadership
  - paragraph: Other HRMS
  - paragraph: Limited or no integrations
  - text: VS
  - paragraph:
    - text: MyWorkMyDay
    - img
  - paragraph: Seamless integration with biometric devices, financial APIs, and accounting systems
  - paragraph: Other HRMS
  - paragraph: Security as an afterthought
  - text: VS
  - paragraph:
    - text: MyWorkMyDay
    - img
  - paragraph: Enterprise-grade compliance and encryption with audit logs
  - img
  - paragraph: Built for growing businesses that demand enterprise power without complexity.
  - text: Why MyWorkMyDay
  - heading "Complete HR software shouldn't be hard to run." [level=2]
  - paragraph
  - list:
    - listitem:
      - heading "One system instead of five spreadsheets." [level=3]
      - paragraph: Employee records, attendance, leave, payroll and hiring in one place, with the same data flowing between them.
    - listitem:
      - heading "Employees mark attendance in two taps." [level=3]
      - paragraph: No training sessions, no manuals. If your team can use a messaging app, they can use this.
    - listitem:
      - heading "Configured around how your company works." [level=3]
      - paragraph: Set up your own locations, departments, shifts, leave plans, reporting lines, roles and permissions - not a fixed template.
    - listitem:
      - heading "Priced for growing Indian businesses." [level=3]
      - paragraph: All modules on every plan. No per-module pricing, no compliance add-on, no enterprise minimum.
  - text: Who It's For
  - heading "Built for businesses whose workforce is getting harder to manage." [level=2]
  - paragraph: Purpose-built workforce automation for every industry.
  - button "Growing Businesses":
    - img
    - text: Growing Businesses
    - img
  - button "Multi-location Teams":
    - img
    - text: Multi-location Teams
    - img
  - button "Field & Site Teams":
    - img
    - text: Field & Site Teams
    - img
  - button "Shift-based Workforces":
    - img
    - text: Shift-based Workforces
    - img
  - button "Multi-entity Organisations":
    - img
    - text: Multi-entity Organisations
    - img
  - heading "When spreadsheets stop scaling with headcount." [level=3]
  - paragraph: Bring employee information, attendance, leave and payroll into one system before manual HR administration becomes another full-time job.
  - text: Indian Payroll & Compliance
  - heading "Payroll built around Indian requirements." [level=2]
  - paragraph: When tax rates change, we update the system. You don't maintain a single government table.
  - paragraph: Our product team tracks statutory changes and ships the updated configuration. Your payroll keeps running.
  - list:
    - listitem:
      - heading "TDS" [level=3]
      - paragraph: Old and new tax regimes, current slabs and surcharge calculations.
    - listitem:
      - heading "EPF" [level=3]
      - paragraph: Employee and employer Provident Fund contributions.
    - listitem:
      - heading "ESI" [level=3]
      - paragraph: ESI contributions calculated through payroll.
    - listitem:
      - heading "Professional Tax" [level=3]
      - paragraph: State-wise PT calculated within payroll.
    - listitem:
      - heading "Employee Tax Declarations" [level=3]
      - paragraph: Collect IT declarations and apply them to TDS.
    - listitem:
      - heading "Payroll Outputs" [level=3]
      - paragraph: Form 24Q, tax challans and employee TDS worksheets.
    - listitem:
      - heading "Full & Final Settlement" [level=3]
      - paragraph: Final salary, recoveries and leave encashment on exit.
  - text: Testimonials
  - heading "See how businesses use MyWorkMyDay in the real world." [level=2]
  - paragraph: From payroll accuracy to smoother attendance operations, MyWorkMyDay helps HR teams feel more in control every day.
  - article:
    - img "Portrait of Rekha"
    - heading "Rekha" [level=4]
    - paragraph: Performance & HR Operations, ThinkSys
    - paragraph: "\"MyWorkMyDay has transformed how we manage performance. It’s incredibly easy to use.\""
  - article:
    - img "Portrait of Hitesh Tyagi"
    - heading "Hitesh Tyagi" [level=4]
    - paragraph: Payroll & Workforce Administration, ThinkSys
    - paragraph: "\"Switching to this platform was the right decision. It eliminated our payroll and attendance management challenges.\""
  - article:
    - img "Portrait of Raghav"
    - heading "Raghav" [level=4]
    - paragraph: VP of Operations, ThinkSys
    - paragraph: "\"MyWorkMyDay has simplified our HR operations, giving teams more time to focus on delivering high-quality software. The platform’s automation and insights make workforce management very smooth and efficient.\""
  - article:
    - img "Portrait of Daniel John"
    - heading "Daniel John" [level=4]
    - paragraph: QA Manager, FractionalQA
    - paragraph: "\"For our organization, MyWorkMyDay is a game‑changer. It has automated all manual HR tasks while ensuring accuracy. It scales with us, keeping operations stress‑free.\""
  - article:
    - img "Portrait of Himanshi Bindal"
    - heading "Himanshi Bindal" [level=4]
    - paragraph: Head of Engineering, VedaSecure
    - paragraph: "\"Compliance and accuracy are integral for our operations, and MyWorkMyDay delivers both. Its secure integrations and real‑time insights have benefited many other operations overall.\""
  - button "Previous testimonial":
    - img
  - button "Next testimonial":
    - img
  - button "Show testimonial position 1"
  - button "Show testimonial position 2"
  - button "Show testimonial position 3"
  - button "Show testimonial position 4"
  - button "Show testimonial position 5"
  - text: Security
  - heading "Your payroll data, handled properly." [level=2]
  - paragraph
  - list:
    - listitem:
      - heading "Hosted in India" [level=3]
      - paragraph: Employee and salary data stays on Indian infrastructure.
    - listitem:
      - heading "Encrypted" [level=3]
      - paragraph: In transit and at rest.
    - listitem:
      - heading "Role-based access" [level=3]
      - paragraph: Configure exactly who can view, edit and approve what.
    - listitem:
      - heading "Backed up daily" [level=3]
      - paragraph: With documented recovery procedures.
    - listitem:
      - heading "Your data is yours" [level=3]
      - paragraph: Full export at any time, including if you leave.
  - text: Pricing
  - heading "Pricing you can see without asking." [level=2]
  - paragraph: Most HR software makes you book a call to find out what it costs. Here's ours.
  - article:
    - heading "Essential" [level=3]
    - text: ₹4,999 /month
    - list:
      - listitem: Up to 50 employees included
      - listitem: +₹110 per additional employee
    - paragraph: Core HR, attendance, leave, shifts and payroll for teams running everyday HR in one place.
    - link "Book a Demo":
      - /url: /contact
      - text: Book a Demo
      - img
  - article:
    - heading "Professional" [level=3]
    - text: Most popular ₹6,999 /month
    - list:
      - listitem: Up to 50 employees included
      - listitem: +₹150 per additional employee
    - paragraph: Everything in Essential, plus enhanced payroll, performance management and project timesheets.
    - link "Book a Demo":
      - /url: /contact
      - text: Book a Demo
      - img
  - article:
    - heading "Enterprise" [level=3]
    - text: Custom
    - list:
      - listitem: Unlimited employees
      - listitem: Custom per-employee pricing
    - paragraph: For multi-entity organisations and larger teams that need tailored configuration and support.
    - link "Talk to Sales":
      - /url: /#footer
      - text: Talk to Sales
      - img
  - paragraph: No setup fee | Implementation support included | Cancel anytime | All prices exclude GST
  - text: Implementation
  - heading "We help you set it up. Your team runs it from there." [level=2]
  - paragraph: Your HR system should reflect how your organisation already works. Our implementation team builds that foundation with you.
  - paragraph: Once setup is complete, your administrators manage everyday configuration themselves. No support ticket to add a department.
  - paragraph: Implementation
  - list:
    - listitem:
      - paragraph: Organisation Setup
      - paragraph: Legal entities, locations, departments and designations.
    - listitem:
      - paragraph: Workforce Policies
      - paragraph: Shifts, leave plans, probation policies, notice periods, attendance rules.
    - listitem:
      - paragraph: Employee Data
      - paragraph: We upload and organise your existing employee information.
    - listitem:
      - paragraph: Roles & Permissions
      - paragraph: Configure who can see, manage and approve what.
    - listitem:
      - paragraph: Payroll Setup
      - paragraph: Salary structures and payroll rules configured for your organisation.
  - text: Discovery questions
  - heading "Frequently Asked Questions" [level=2]
  - paragraph: Quick answers to help you understand our platform, key features, and how MyWorkMyDay helps your business grow.
  - button "What is cloud-based HR software?":
    - text: What is cloud-based HR software?
    - img
  - button "What's the difference between HRIS, HRMS and HCM?":
    - text: What's the difference between HRIS, HRMS and HCM?
    - img
  - button "How much does HR software cost in India?":
    - text: How much does HR software cost in India?
    - img
  - button "Which HR software is best for small businesses in India?":
    - text: Which HR software is best for small businesses in India?
    - img
  - button "Is cloud HR software safe for payroll data?":
    - text: Is cloud HR software safe for payroll data?
    - img
  - button "Can MyWorkMyDay replace the spreadsheets we use for HR?":
    - text: Can MyWorkMyDay replace the spreadsheets we use for HR?
    - img
  - button "Does attendance connect with payroll?":
    - text: Does attendance connect with payroll?
    - img
  - button "Can employees mark attendance outside the office?":
    - text: Can employees mark attendance outside the office?
    - img
  - button "Can we use our existing biometric device?":
    - text: Can we use our existing biometric device?
    - img
  - button "Can different teams have different leave plans and shifts?":
    - text: Can different teams have different leave plans and shifts?
    - img
  - button "Does MyWorkMyDay support multiple legal entities?":
    - text: Does MyWorkMyDay support multiple legal entities?
    - img
  - button "Can I import our existing employee data from Excel?":
    - text: Can I import our existing employee data from Excel?
    - img
  - button "How long does implementation take?":
    - text: How long does implementation take?
    - img
  - img
  - text: 98% Get Started with MyWorkMyDay
  - heading "See it working with your own setup." [level=2]
  - paragraph: A 30-minute walkthrough using your org structure, your shifts, your payroll rules. No slides.
  - img
  - paragraph: Setup support included
  - img
  - paragraph: Live in under 2 weeks
  - img
  - paragraph: No setup fee
- text: Connect Instantly
- heading "We’re here to help simplify operations." [level=2]
- paragraph: Our experts are ready with custom demos, onboarding support, and 24/7 technical assistance.
- link "CALL SUPPORT 8448723111":
  - /url: tel:8448723111
  - img
  - text: CALL SUPPORT 8448723111
  - img
- link "EMAIL SALES sales@myworkmyday.com":
  - /url: mailto:sales@myworkmyday.com
  - img
  - text: EMAIL SALES sales@myworkmyday.com
  - img
- contentinfo:
  - link "MyWorkMyDay logo":
    - /url: /#home
    - img "MyWorkMyDay logo"
  - paragraph: An all-in-one workforce management platform for modern enterprises. We help you build a better workplace- one day at a time.
  - link "Twitter":
    - /url: https://x.com/myworkmyday
    - img "Twitter"
  - link "LinkedIn":
    - /url: https://www.linkedin.com/company/myworkmyday
    - img "LinkedIn"
  - link "Facebook":
    - /url: https://www.facebook.com/myworkmyday
    - img "Facebook"
  - link "Instagram":
    - /url: https://www.instagram.com/myworkmyday/
    - img "Instagram"
  - heading "Product" [level=4]
  - list:
    - listitem:
      - link "Features":
        - /url: /#features
    - listitem:
      - link "Pricing":
        - /url: /pricing#pricing-hero
  - heading "Company" [level=4]
  - list:
    - listitem:
      - link "About Us":
        - /url: /about#about
    - listitem:
      - link "Contact":
        - /url: /contact
  - heading "Subscribe to our newsletter" [level=4]
  - paragraph: Stay updated with the latest insights in HR technology and workforce management.
  - text: Enter your email for the MyWorkMyDay newsletter
  - img
  - textbox "Enter your email for the MyWorkMyDay newsletter":
    - /placeholder: Enter your email
  - button "Subscribe to the MyWorkMyDay newsletter":
    - img
  - paragraph: Newsletter form ready
  - heading "Download Mobile App" [level=4]
  - paragraph: Download our app instantly from the App Store or Google Play Store.
  - link "Download MyWorkMyDay on the Apple App Store":
    - /url: https://apps.apple.com/us/app/myworkmyday/id1226437811
    - img "Download on the App Store"
  - link "Download MyWorkMyDay on Google Play":
    - /url: https://play.google.com/store/apps/details?id=com.thinksys.tsbuddy
    - img "Get it on Google Play"
  - link "Privacy Policy":
    - /url: /privacy-policy
  - paragraph: © 2026 MyWorkMyDay Inc. All rights reserved.
- alert
```

# Test source

```ts
  1  | const { test , expect} = require("@playwright/test");
  2  | 
  3  | // Browser Context Test
  4  | test.only("Browser Context Playwright Test", async ({ browser }) => {
  5  | 
  6  |     const context = await browser.newContext();
  7  |     const page = await context.newPage();
  8  |     await page.goto("https://dth2bpnu70uuy.cloudfront.net/login");
  9  |     console.log (await page.title());
  10 |     await page.locator('input#login-identifier').fill("shukla.gaurav@thinksys.com");
  11 |     await page.locator('input#login-password').fill("Test@123");
  12 |     await page.locator('.toggle-track').click() ;
  13 |     await page.locator('button[type="submit"]').click();
  14 | 
  15 | 
  16 | });
  17 | 
  18 | // Page Context Test
  19 | test("Page Context Playwright Test", async ({ page }) => {
  20 | 
  21 |     await page.goto("https://www.google.com");
  22 |      console.log (await page.title());
  23 |      await expect(page).toHaveTitle("Google") ;
  24 | 
  25 | });
  26 | 
  27 | test.only(" Context Playwright Test", async ({ page }) => {
  28 | 
  29 |     await page.goto("https://myworkmyday.com");
  30 |      console.log (await page.title());
> 31 |      await expect(page).toHaveTitle("Google") ;
     |                         ^ Error: expect(page).toHaveTitle(expected) failed
  32 | 
  33 | } ) ;
```
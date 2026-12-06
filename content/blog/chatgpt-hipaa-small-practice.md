---
title: "ChatGPT HIPAA Small Practice Guide: What Staff Can Paste In"
description: Can your front desk paste patient info into ChatGPT or Claude? Here is where HIPAA draws the line, which plans offer a BAA, and a simple AI rule for staff.
date: "2026-12-06"
category: AI & Automations
keyword: chatgpt hipaa small practice
image: blog-chatgpt-hipaa-small-practice.jpg
relatedServices:
  - ai-services-automations
relatedIndustries:
  - healthcare
faq:
  - q: Is ChatGPT HIPAA compliant?
    a: Not by default. HIPAA applies to how you use a tool, and the question is whether the vendor has signed a business associate agreement (BAA) covering the exact product your staff types into. As of 2026, OpenAI lists only certain products as HIPAA eligible, and the free and Plus plans are not among them.
  - q: Can I use ChatGPT or Claude if I remove the patient's name?
    a: Only if the information is truly de-identified under HIPAA. That means removing all 18 identifier types, including dates, small geographic areas and any unique codes, and having no knowledge that what remains could identify the person. Removing just the name usually isn't enough.
  - q: What can my practice use AI for without a BAA?
    a: Tasks that involve no patient information, such as drafting a website page, writing a generic recall message template, summarizing a public article, or outlining a staff training. If a task needs a real patient's details, it needs a tool covered by a BAA.
photo:
  id: 009250f6-639d-4100-aa1b-c536809e8869
  credit: Direct Media
  license: CC0
  source: https://stocksnap.io/photo/doctor-patient-2CKENQVERF
---

A medical assistant pastes a patient's message into ChatGPT to get help writing a reply. It feels harmless, and it might be a HIPAA problem. Here is where the line sits for a small practice and how to set a rule your staff will follow.

*This is general information for practice owners, not legal advice. Talk to your compliance officer or healthcare attorney about your specific setup.*

## The short answer

If the text includes protected health information (PHI), you shouldn't put it into an AI tool unless the vendor has signed a business associate agreement (BAA) covering that specific product. You also need to have set it up correctly.

HHS has said for years that a cloud provider that creates, receives, maintains or transmits electronic PHI for you is a business associate. HHS's cloud guidance says a covered entity should understand the provider's environment, run its own risk analysis, and enter into appropriate BAAs. An AI chatbot that processes patient text is a cloud service. The same logic applies.

Most of the confusion comes from the plan names. "ChatGPT" and "Claude" each cover several products, and only some of them come with a BAA.

## Which plans offer a BAA (as of 2026)

Vendors change these lists often, so check the vendor's own page before you rely on any of this.

| Tool | Generally no BAA available | BAA available |
|---|---|---|
| ChatGPT | Free, Plus, Pro, and Business | ChatGPT for Healthcare, Enterprise with Regulated Workspace, ChatGPT for Clinicians, and the API with Modified Retention |
| Claude | Free, Pro, Max, and Team | Enterprise plans with HIPAA enabled, and the first-party API |

Here is what the sources say:

- OpenAI's help center lists ChatGPT for Healthcare, ChatGPT for Enterprise with Regulated Workspace, ChatGPT FedRAMP, ChatGPT for Clinicians and API with Modified Retention as HIPAA eligible products available with a BAA. See [OpenAI's HIPAA eligible products page](https://help.openai.com/en/articles/20001069-hipaa-eligible-products-and-functionality).
- Reporting on OpenAI's BAA help article says that OpenAI does not offer a BAA for ChatGPT Business. A [third-party summary](https://www.bdemerson.com/article/is-chatgpt-hipaa-compliant) walks through it.
- Anthropic provides a BAA covering its HIPAA-ready services, such as the first-party API, Claude in Microsoft Foundry, or Enterprise plans. The details are on [Anthropic's BAA page](https://privacy.claude.com/en/articles/8114513-business-associate-agreements-baa-for-commercial-customers).
- Team plans and individual plans (Free, Pro, and Max) can't enable HIPAA at all.
- Buying an eligible plan isn't enough on its own. For Claude Enterprise, the Primary Owner of the organization must activate HIPAA compliance in the organization settings and accept Anthropic's BAA. Anthropic's [HIPAA-ready Enterprise article](https://support.claude.com/en/articles/13296973-hipaa-ready-enterprise-plans) covers the steps.

For a solo practitioner or a five-person clinic, this matters because the plan most small offices pay for ($20 a month, one login) is usually not on the covered list. The covered options generally mean an enterprise-style contract or a developer setup, which may be more than you need.

## A BAA is necessary, not sufficient

Even with a signed BAA, you still own your side of HIPAA. That means:

- Staff use the covered account, not a personal login.
- Access is limited to people who need it.
- Your risk analysis and policies mention the tool.
- Some features may sit outside the BAA. Anthropic's page lists features that are covered and ones that are not, so read it.
- A BAA with the vendor doesn't extend to another company's app built on top of it. A third-party app that uses the API needs its own BAA chain.

## What counts as PHI (more than a name)

Many staff think PHI means a name and a diagnosis. It's broader. Under HIPAA's Safe Harbor method, de-identified data has to have 18 categories of identifiers removed, for the individual and for relatives, employers, and household members, plus no actual knowledge that the remaining information could identify the individual.

The categories people forget:

- **Dates.** All date elements except the year, including appointment dates and dates of service. "Seen on March 3" is an identifier.
- **Small locations.** Street, city, county, and most ZIP codes.
- **Phone numbers, emails, and account or record numbers.**
- **Free text and file names.** Names inside free-text fields and file names count. A scanned form called "Jones_intake.pdf" carries a name.
- **Photos and voice.** Full-face photos and voice recordings need care.
- **Catch-all.** Any other unique identifying number, characteristic, or code.

This is why "I just took out the name" doesn't hold up. A rare condition in a small town, plus a date, can still point to one person. For the full list, see this [Safe Harbor checklist](https://blog.hipaa.app/safe-harbor-de-identification-18-identifiers/).

## What staff can and can't do with a non-covered AI tool

Say you've decided your practice won't pay for a covered plan yet. That's a reasonable choice, and there's still a lot of useful, no-PHI work AI can do.

**Fine without a BAA (no patient details involved):**

- Draft a service page for your website, such as "What to expect at your first physical therapy visit."
- Write a generic template for appointment reminders or recall messages, with placeholders like [first name].
- Rewrite your office policy handout in plainer language.
- Plan a staff training or write job postings.
- Brainstorm replies to common review themes, without naming or describing a specific patient.

**Not okay without a BAA:**

- Pasting a patient message, voicemail transcript, or intake form to get a reply drafted.
- Uploading a schedule export, a superbill, or an insurance denial letter.
- Asking "what could this patient's symptoms mean?" with a real chart summary.
- Feeding call recordings from your phone system into a chatbot.

A note on reviews: even a public Google review is risky to answer with real details. Replying in a way that confirms someone was a patient can itself be a disclosure. Our post on [Google reviews for medical practices](/blog/google-reviews-for-medical-practices/) covers safe wording.

## Write a one-page AI rule for your team

You don't need a 30-page policy to start. You need something staff will read. Here is a workable outline:

1. **Name the approved tools.** List the exact products and plans, and say which ones are covered by a BAA.
2. **Say what's banned.** "No patient names, dates, phone numbers, photos, or records in any tool not on the covered list."
3. **Require work accounts.** No personal logins on work tasks.
4. **Give a redaction habit.** If staff must use a non-covered tool, use placeholders and generic descriptions, and check the identifier list above first.
5. **Say who to ask.** Name one person who decides whether a new tool is allowed.
6. **Define what to do after a mistake.** If PHI was pasted into the wrong tool, tell the privacy officer the same day. Don't quietly delete the chat.
7. **Review it twice a year.** Plans and terms change.

For a broader template that isn't healthcare specific, see our post on an [AI policy for small business employees](/blog/ai-policy-for-small-business-employees/).

## Questions to ask before you pay for a covered tool

Whether it's ChatGPT, Claude, or a front-desk AI product from a third party, ask:

- Will you sign a BAA, and does it cover the exact plan and features I'll use?
- Is my data used to train your models?
- How long do you keep prompts and uploaded files, and can I delete them?
- Who on my side can switch HIPAA settings on, and what happens if they leave?
- Which features fall outside the BAA, such as plug-ins, connectors, or browsing?
- If you use subcontractors, do they sign BAAs with you?
- What is your breach notification process and timeline?

Write the answers down and keep them with your HIPAA documentation. If a vendor won't answer in writing, that tells you something.

## Where AI can help a small practice most

The best returns usually come from the repetitive work around the visit, such as recall reminders, intake logistics, and call handling, not from clinical questions. If you're weighing options, these posts go deeper on the practical side:

- [Patient recall system for a small practice](/blog/patient-recall-system-small-practice/)
- [Online patient intake forms for a small practice](/blog/online-patient-intake-forms-small-practice/)
- [HIPAA and text messaging for a small practice](/blog/hipaa-text-messaging-small-practice/)
- [AI receptionist for a dental office](/blog/ai-receptionist-for-dental-office/)

Each of these touches patient information at some point, so the BAA question comes first every time.

## How RGS helps

Revenue Generating Solutions helps local service businesses, including healthcare and wellness practices, plan and set up AI services and automations. If you want help sorting which tasks in your office are safe to automate and which need a covered tool, start with our [AI Services & Automations](/services/ai-services-automations/) page and the [healthcare AI page](/industries/healthcare/ai-services-automations/). You can also see how we work with [healthcare practices](/industries/healthcare/) or [contact us](/contact/) at (617) 877-5608.

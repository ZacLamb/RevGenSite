---
title: "AI Client Intake for Law Firms: What to Automate and Keep Human"
description: "How to use AI client intake for law firms safely: what to automate, what attorneys should handle, and the confidentiality questions to ask any vendor."
date: "2026-12-02"
category: AI & Automations
keyword: ai client intake for law firms
image: blog-ai-client-intake-law-firms.jpg
relatedServices:
  - ai-services-automations
  - crm-build-management
relatedIndustries:
  - healthcare
faq:
  - q: Can an AI chatbot or voice assistant handle client intake for a law firm?
    a: Yes, for collecting contact details, practice area, and basic facts, and for scheduling. It should not give legal advice or decide whether you take the case. Your state's rules and your ethics counsel set the final limits, so check them before launch.
  - q: Do I need client consent before using AI for intake?
    a: It depends on the tool and the data. ABA Formal Opinion 512 says informed consent is needed before client information goes into a self-learning tool, and that boilerplate in an engagement letter is not enough. Intake tools that don't train on inputs change that analysis, so confirm the vendor's terms in writing.
  - q: Is it legal to record intake calls in Massachusetts?
    a: Massachusetts is an all-party consent state, and its wiretap statute targets secret recording. If an AI assistant or call recorder is running, tell every caller at the start of the call. Have your attorney review the exact script.
photo:
  id: dab1d2b0-961a-4b5b-9d6e-c7cb27fb3c22
  credit: Mali Maeder
  license: CC0
  source: https://stocksnap.io/photo/clinic-doctor-6C4YTOELUE
---

Most law firms lose potential clients the same way trades lose jobs: someone calls after hours, gets voicemail, and calls the next firm. AI intake can fix that. But a law firm's intake data is some of the most sensitive information any small business handles, so the rules for what you automate are stricter than for a plumber's booking form.

This is a practical guide for owners and office managers, not legal advice. Run any final setup past your own ethics counsel or bar.

## Why law firm intake is different

The person filling out your form or talking to your assistant is a prospective client, and that status carries duties. Under ABA Model Rule 1.18, a lawyer may not use or reveal what they learn from a prospective client, even if no one ends up hired, and the duty applies no matter how brief the first conversation is. The same comment tells lawyers to limit the initial consultation to information reasonably necessary to decide whether to take the matter, which is a good design rule for an intake bot too.

Two more points shape everything below:

- ABA Formal Opinion 512, issued in July 2024, applies existing duties (competence, confidentiality, client communication, candor, supervision, and fees) to generative AI rather than creating new rules. A [plain-English summary](https://legalaicompliance.help/aba-formal-opinion-512/) is a good starting point.
- The opinion also notes that the confidentiality duty under Rule 1.18(b) extends to AI tools used with prospective clients. See the [Washington State Bar News overview](https://wabarnews.org/2025/03/13/rpc-1-18-duties-to-prospective-clients/) of Rule 1.18.

In plain terms: your intake tool is part of your firm, and you are responsible for what it does with a stranger's story.

## What to automate

These tasks are repetitive, low-judgment, and don't require an attorney's eyes in the first minute:

- **After-hours and overflow answering.** Greet the caller or texter, say it's an automated assistant, and capture name, phone, email, and best time to reach them. Our post on an [AI receptionist for contractors](/blog/ai-receptionist-for-contractors/) covers the mechanics, and the same call flow logic applies.
- **Practice-area routing.** Ask one or two neutral questions ("What kind of matter is this?") and tag the lead so the right attorney or paralegal sees it.
- **Conflict-check data capture.** Collect full names of the prospective client and the other parties so staff can run the conflict check before anyone discusses details.
- **Scheduling.** Offer consultation slots, send confirmations, and send reminders. The principles in [reducing no-shows with appointment reminders](/blog/reduce-no-shows-appointment-reminders/) apply directly.
- **Document checklists.** After a consult is booked, tell the person what to bring.
- **Fast acknowledgment.** A prompt "we got your message, here's what happens next" matters. See [speed to lead for home services](/blog/speed-to-lead-home-services/) for why the first response wins so often.
- **Internal summaries.** Turn a messy intake into a structured note for a human to review.

## What to keep human

| Task | Why it stays with a person |
|---|---|
| Deciding whether to take the case | A legal and business judgment, and part of the lawyer's professional responsibility |
| Any legal advice, including "do I have a case?" | Giving advice invites unauthorized-practice and implied-relationship problems |
| Conflicts decisions | Staff and attorneys must act on the conflict data the tool collects |
| Emergencies and safety (arrests, domestic violence, deadlines) | Needs an immediate, trained response |
| Fee discussions and engagement letters | Terms and consent belong in a lawyer-reviewed process |
| Sensitive disclosures | Someone describing trauma should reach a person quickly |
| Final review of anything the AI summarized | Summaries can drop or distort facts |

Intake software vendors commonly describe the same boundary: the agent collects information and never gives legal advice, because crossing that line risks unauthorized practice of law and accidental attorney-client relationships. Treat that as a design requirement, not a nice-to-have.

Also build an escape hatch. If a caller says "I'm being arrested" or "I have a hearing tomorrow," the assistant should stop questioning and transfer or alert a human immediately.

## Confidentiality questions to ask any intake vendor

Opinion 512 tells lawyers to assess the risk that information will be disclosed or accessed, and to read the tool's terms of use, privacy policy, and data-retention terms. It also applies supervisory duties to outside providers, saying these concepts "also apply to GAI providers and tools." Here is what that looks like as a vendor questionnaire:

1. **Does the tool train on our inputs?** For self-learning tools, the opinion says client informed consent is required before inputting information relating to the representation, and a general boilerplate clause in an engagement letter is not enough. Get the vendor's no-training commitment in writing.
2. **Which AI model providers touch our data?** Ask for every subprocessor, not just the brand name on the dashboard.
3. **Where is data stored, and for how long?** Ask for retention periods and how to delete a record, including recordings and transcripts.
4. **Who at the vendor can see conversations?** Ask about access controls and support staff.
5. **Will you sign a confidentiality agreement?** A vendor that won't is a vendor you shouldn't use.
6. **What happens in a breach?** Ask about notification timing and who you call.
7. **Can we export and delete everything if we leave?**
8. **Can we limit what the assistant asks?** You want to collect only what's needed. Rule 1.18's comment on limiting early information supports this.
9. **Can we see logs?** You need a record of what the assistant said, to audit for legal advice or promises.
10. **Is there a human handoff?** Ask how quickly an alert reaches a person and what happens if no one answers.

Write the answers down. A one-page vendor file is part of showing you made reasonable efforts.

Intake involving health information adds another layer. Our posts on [HIPAA and text messaging](/blog/hipaa-text-messaging-small-practice/) and [AI for healthcare practices](/industries/healthcare/ai-services-automations/) cover a similar confidentiality mindset, and some firms (personal injury, for example) handle medical details.

## Recording, texting, and disclosure

If your assistant answers calls, think about recording first. Massachusetts requires everyone on a private call to consent before it is recorded under M.G.L. c. 272, § 99, and Massachusetts courts have read the statute's "secretly" language to allow recording with the other party's actual knowledge. One compliance guide notes that an AI call assistant or automated transcription system recording a call with a Massachusetts resident still triggers the all-party consent requirement. Whatever your state, open each call with a clear notice that it's an automated assistant and the call may be recorded, and have your attorney approve the wording. See [the Massachusetts wiretap overview](https://mwpetersonlaw.com/massachusetts-wiretapping-law-m-g-l-c-272-%C2%A7-99/) for background.

For texting, follow the same logic as any business: register your number and get consent. Our guides on [missed-call text-back setup](/blog/missed-call-text-back-setup/) and [A2P 10DLC registration](/blog/a2p-10dlc-texting-registration-small-business/) explain the steps, but don't put sensitive case details in text messages.

On disclosure of AI use, ethics guidance differs by state. As of June 2026, trackers reported no formal Massachusetts ethics opinion on generative AI, though bar counsel has published an article applying Rules 1.1, 1.6, 5.1, and 5.3 to it. Court-related AI guidance has also been moving, so check current Massachusetts and your own state's sources before launch. Also read [ABA Opinion 512 summaries](https://www.prodigylegal.com/lpo/guides/aba-formal-opinion-512-generative-ai-checklist) alongside your state's rules.

## A simple intake flow you can adapt

1. **Greeting.** State that it's an automated assistant, that it can't give legal advice, and that no attorney-client relationship exists until the firm confirms one. Disclaimers like these are widely recommended by intake vendors, though they don't replace your own judgment about the rules.
2. **Minimum data.** Name, contact info, matter type, other parties' names for conflicts, and any urgent deadline.
3. **Emergency check.** One question about immediate danger or a deadline within days, with a human escalation path.
4. **Booking or callback.** Offer a time, or promise a specific callback window you can keep.
5. **Staff review.** A human reviews the summary, runs conflicts, and decides next steps.
6. **Follow-up.** If the case isn't a fit, send a polite non-engagement message so the person knows they should seek other counsel promptly. Rule 1.18 says the lawyer should inform the prospective client or decline when a conflict or other reason for non-representation exists.

Then track what happens. A [CRM with clear pipeline stages](/blog/crm-pipeline-stages-service-business/) and a way to [track where your leads come from](/blog/track-where-your-leads-come-from/) show you whether intake automation is actually producing consults.

## How RGS can help

Revenue Generating Solutions builds [AI services and automations](/services/ai-services-automations/) for local service businesses in Massachusetts and New England. If you want help mapping an intake workflow, deciding what gets automated and what routes to a person, or organizing the vendor questions above, call (617) 877-5608 or [contact us](/contact/). We don't give legal advice, so your ethics counsel makes the call on your professional rules.

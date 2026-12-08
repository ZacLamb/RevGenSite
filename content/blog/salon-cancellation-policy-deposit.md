---
title: "Salon Cancellation Policy and Deposit: Wording and Settings"
description: "Write a salon cancellation policy and deposit that clients accept: sample wording, booking-app settings to check, and reminder automation to cut no-shows."
date: "2026-12-08"
category: AI & Automations
keyword: salon cancellation policy deposit
image: blog-salon-cancellation-policy-deposit.jpg
relatedServices:
  - ai-services-automations
  - crm-build-management
relatedIndustries:
  - healthcare
faq:
  - q: Should a salon use a deposit or a card on file for cancellations?
    a: Use a deposit for long, high-value or new-client appointments, and a card on file for short services and regulars. A deposit is money you already hold. A card on file only gives you permission to charge a fee later, and the client can dispute it.
  - q: How much notice should a salon cancellation policy require?
    a: Most salons pick 24 hours for standard services and 48 to 72 hours for long appointments like color corrections or bridal work. The right number is how long it takes you to refill the chair, so look at how fast your waitlist usually fills.
  - q: Do I need to register to send automated salon reminder texts?
    a: If your reminders go out from an app over a regular 10-digit business number, yes. As of 2026, major US carriers block unregistered A2P 10DLC traffic. Some booking apps handle the registration for you, so ask yours before you turn reminders on.
relatedBlogs: []
photo:
  id: f73e5253-8bf9-43c8-86fe-ab288b8dcf1c
  credit: Direct Media
  license: CC0
  source: https://stocksnap.io/photo/doctor-patient-WY8KTJHDJZ
---

A cancellation policy only works if clients see it before they book, agree to it, and you enforce it the same way every time. Most salon owners fail on the last part, because charging a regular feels awkward and the app settings are fiddly.

This guide covers how to choose between a deposit and a card on file, wording you can adapt, the settings to check in common booking apps, and how to automate the reminders so the policy mostly runs itself.

## Deposit or card on file: pick by service, not one rule for everything

These are two different tools. Booksy's help center explains the split well. With a deposit, clients prepay part or all of the service at booking, and you keep those funds if they cancel or don't show. With a cancellation fee, clients see your policy and put a card on file, and if they cancel late or no-show you choose to charge the fee or waive it.

Here is a simple way to split it:

| Situation | Better tool | Why |
| --- | --- | --- |
| New client, any service | Deposit | You have no history with them |
| Color, extensions, corrective work (3+ hours) | Deposit, 25% to 50% | A missed slot costs you half a day |
| Bridal, events, group bookings | Deposit plus a written agreement | Many chairs and stakes are high |
| Cut or blowout for a regular | Card on file | Low friction, rarely needed |
| Walk-in or same-day booking | None, or card on file | Short notice already limits no-shows |

Say a balayage is $240 and takes four hours. A 30% deposit is $72. If the client no-shows, you keep $72 against a lost half day. If it were a card-on-file fee instead, you'd have to charge $72 or more after the fact and hope it doesn't get disputed.

## Policy wording you can adapt

Keep it short, specific and polite. Put the numbers in the first two sentences. Here is a template to change to fit your shop:

> **Cancellations and deposits.** We hold your appointment time just for you. To book color services over three hours, we collect a 30% deposit, which is applied to your final total. Please give us at least 48 hours' notice to cancel or reschedule. Changes made inside that window forfeit the deposit. Cancellations under 24 hours for other services are charged 50% of the service price, and no-shows are charged in full. If you arrive more than 15 minutes late, we may need to shorten or reschedule your service. Emergencies happen, so call us and we'll talk it through.

What makes this version work:

- **Exact windows and percentages.** No "may be charged a fee."
- **Says what the deposit does.** Applied to the total if they show, kept if they don't.
- **Covers lateness.** That's where many salons quietly lose time.
- **Leaves you room.** The last line gives you permission to waive a fee without looking inconsistent.

Vagaro's salon policy guide uses a similar structure, with 50% charged for less than 24 hours' notice and 100% for no-shows. Treat that as one example of a common structure and not a rule.

## Settings to check in your booking app

Every app handles this differently, and a few details trip people up. As of 2026, here is what the vendors' own documentation and support replies say. Check your own dashboard, because menus change.

**Square Appointments.** The settings live under Appointments > Settings > Payments & cancellations. You can set a flat cancellation fee per appointment or per service, and with the per-service option you must enter a fee for every service in your catalog or you can't charge one. One limitation to know about: a Square support reply says Square doesn't support separate automatic fee rules for late cancellations versus no-shows. If your policy says 50% for late cancels and 100% for no-shows, you may need to handle the 50% case manually. Square also notes you can charge a cancellation fee up to 14 days after the appointment.

**Booksy.** To charge fees automatically, go to Business Settings → Payments & Checkout → No-Show Protection. Decide there whether to auto-charge or review each case.

**Fresha.** If you collect a deposit and the client doesn't attend, you can mark the appointment as a no-show and keep the deposit. Be careful with the button, because a no-show fee cannot be reversed once it has been charged.

**Vagaro.** Vagaro says that if you use a scheduling app with payments built in, you can collect a deposit at the time of booking. Confirm in your account how fee percentages and time windows are configured.

Whichever app you use, run this checklist:

1. Book a test appointment as a new client on your phone. Does the policy appear before payment?
2. Does the client have to tick a box or otherwise agree?
3. Does the confirmation text or email repeat the policy and the deadline?
4. What happens when you cancel inside the window? Does the fee fire automatically or wait for you?
5. Can you refund or waive a fee in two taps?
6. What does the app charge you to process deposits and fees? Rates vary by vendor and plan.

## The legal and dispute side (as of 2026)

This is not legal advice, and you should have a Massachusetts attorney read your final wording. Two practical points are worth knowing.

First, disclosure. Massachusetts' consumer protection regulations say it is an unfair or deceptive practice to fail to disclose any fact that might have influenced a buyer not to enter the transaction ([940 CMR 3.00, Massachusetts Attorney General](https://www.mass.gov/doc/940-cmr-3-consumer-protection-general-regulations/download)). A cancellation fee is exactly that kind of fact. Show it before booking, not in the footer of a receipt.

Second, chargebacks. If a client disputes a fee with their bank, your evidence matters. Stripe's dispute guidance lists the cancellation policy as provided to the customer and an explanation of how and where you provided it before purchase as recommended evidence ([Stripe dispute categories](https://docs.stripe.com/disputes/categories?dispute-category=subscription-canceled&evidence-for=offline-service)). Stripe also charges a fee per dispute, a $15 dispute received fee in the US, per [Healthie's summary of Stripe's policy](https://help.gethealthie.com/article/59-client-initiated-chargeback). So a policy the client clearly agreed to, plus saved reminders, is your best protection.

## Automate the policy so you're not the bad guy

When the system sends the reminders and applies the rules, it feels like the salon's policy and not your personal decision. Here is a sequence to build in your booking app or a separate automation tool:

1. **Instant confirmation.** Service, stylist, time, deposit paid, and the cancellation deadline written out as a date and time, not "24 hours."
2. **Reminder at 72 hours** for long services, with a reschedule link.
3. **Reminder at 24 hours** asking for a reply: C to confirm, R to reschedule. A client who replies R gives you notice while you can still refill the slot.
4. **Waitlist alert.** When someone cancels, text the waitlist automatically, first reply gets the slot.
5. **Fee review queue.** Late cancellations go to one person (you or the front desk) who approves or waives in one tap. Keep a short note on why.
6. **Receipt of the fee.** A plain message saying what was charged and why, with a link to the policy they agreed to.

For more on reminder timing, see [our guide to reducing no-shows with appointment reminders](/blog/reduce-no-shows-appointment-reminders/). If calls to rebook go unanswered during appointments, an [AI receptionist for a salon or spa](/blog/ai-receptionist-for-salon-spa/) can take them.

One technical note. Automated texts from a regular 10-digit number need carrier registration. Messageiq reports that since February 2025, all major US carriers block unregistered A2P traffic from 10-digit numbers ([source](https://messageiq.io/blogs/10dlc-registration-sms-compliance/)). Separately, TCPA consent rules are law and apply regardless of registration ([source](https://readysms.io/blog/is-10dlc-required)), so collect text consent at booking. Our post on [A2P 10DLC registration for small businesses](/blog/a2p-10dlc-texting-registration-small-business/) walks through the steps.

## Decide your exceptions before they happen

Most policy fights come from improvised exceptions. Write down three rules for yourself:

- **Waive the first late cancel** for a client with a good history, and tell them it's a one-time courtesy.
- **Always waive for genuine emergencies**, such as illness, a death in the family or a car accident. Ask for nothing but a call.
- **Never waive for repeat offenders.** After two late cancels, switch that client to deposits.

Track who gets waived. A simple tag on the client record ("courtesy waiver used") keeps staff consistent. If you run a wellness practice or med spa, the same logic applies, and our [healthcare and wellness industry page](/industries/healthcare/) covers more of that setup.

## How RGS can help

Revenue Generating Solutions builds automations for local service businesses, including the confirmation, reminder, waitlist and follow-up workflows described above. If you want help wiring them into your booking system, see our [AI Services & Automations](/services/ai-services-automations/) page, or tie them into a client database with [CRM Build & Management](/services/crm-build-management/). You can also reach us at (617) 877-5608 or through the [contact page](/contact/).
